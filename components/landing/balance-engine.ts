import { getNeed, type NeedId } from "@/lib/brief";

/**
 * Física de la balanza del hero. Escribe estilos directo en el DOM para no
 * renderizar React en cada cuadro, y se duerme sola cuando todo queda quieto.
 */

const GRAVITY = 3000;
const STIFFNESS = 52;
const DAMPING = 3.5;
const STEP = 1 / 120;
const BLOCK_GAP = 8;
/** Aire que queda entre la última pesa y la punta de la barra. */
const TIP_MARGIN = 10;
/** Aire mínimo entre las pesas de adentro y el apoyo. */
const CENTER_MARGIN = 16;

type Body = {
  id: NeedId;
  sign: -1 | 1;
  el: HTMLElement;
  on: boolean;
  landed: boolean;
  /** Posición sobre el brazo, medida desde el apoyo. */
  x: number;
  targetX: number;
  /** Altura de reposo sobre la barra. */
  rest: number;
  /** Altura extra mientras cae o rebota. */
  drop: number;
  velocity: number;
  squash: number;
  alpha: number;
};

type EngineOptions = {
  stage: HTMLElement;
  beam: HTMLElement;
  fulcrum: HTMLElement;
  blocks: ReadonlyMap<NeedId, HTMLElement>;
  /** Recibe la inclinación normalizada, de -1 (izquierda abajo) a 1. */
  onTilt: (tilt: number) => void;
};

export type BalanceEngine = {
  sync: (needs: readonly NeedId[]) => void;
  push: (side: -1 | 0 | 1) => void;
  destroy: () => void;
};

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

export function createBalanceEngine({
  stage,
  beam,
  fulcrum,
  blocks,
  onTilt,
}: EngineOptions): BalanceEngine {
  const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  const bodies = new Map<NeedId, Body>();

  for (const [id, el] of blocks) {
    bodies.set(id, {
      id,
      sign: getNeed(id).side === "codigo" ? -1 : 1,
      el,
      on: false,
      landed: false,
      x: 0,
      targetX: 0,
      rest: 0,
      drop: 0,
      velocity: 0,
      squash: 0,
      alpha: 0,
    });
  }

  let order: readonly NeedId[] = [];
  let arm = 0;
  let maxAngle = 0.1;
  let blockWidth = 0;
  let blockHeight = 0;
  let angle = 0;
  let spin = 0;
  let pushSide: -1 | 0 | 1 = 0;
  let frame: number | null = null;
  let lastTime = 0;
  let carry = 0;
  let visible = true;

  const measure = () => {
    const sample = bodies.values().next().value;
    arm = beam.offsetWidth / 2;
    blockWidth = sample?.el.offsetWidth ?? 0;
    blockHeight = sample?.el.offsetHeight ?? 0;
    // La punta de la barra llega justo al piso.
    maxAngle = Math.asin(clamp((fulcrum.offsetHeight - 4) / Math.max(arm, 1), 0, 0.5));
  };

  const slotFor = (index: number) => {
    // Si dos pesas no entran una al lado de la otra, se apilan.
    if (arm < blockWidth * 2 + BLOCK_GAP + TIP_MARGIN + CENTER_MARGIN) {
      return { x: arm * 0.6, rest: index * (blockHeight + 3) };
    }
    const inner = Math.min(
      arm * 0.36 + blockWidth / 2 - 30,
      arm - TIP_MARGIN - blockWidth * 1.5 - BLOCK_GAP
    );
    const outer = inner + blockWidth + BLOCK_GAP;
    if (index === 0) return { x: inner, rest: 0 };
    if (index === 1) return { x: outer, rest: 0 };
    return { x: (inner + outer) / 2, rest: blockHeight + 3 };
  };

  const layout = () => {
    for (const sign of [-1, 1] as const) {
      const stack = order
        .map((id) => bodies.get(id))
        .filter((body): body is Body => body !== undefined && body.sign === sign);

      stack.forEach((body, index) => {
        const slot = slotFor(index);
        const isNew = !body.on;

        body.targetX = slot.x * sign;
        if (isNew) {
          body.on = true;
          body.landed = false;
          body.x = body.targetX;
          body.rest = slot.rest;
          body.drop = stage.offsetHeight + 160;
          body.velocity = 0;
          body.squash = 0;
          body.alpha = 1;
        } else if (slot.rest !== body.rest) {
          // Se corre una pesa de abajo: esta cae la diferencia.
          body.drop = Math.max(0, body.drop + body.rest - slot.rest);
          body.rest = slot.rest;
        }
      });
    }

    for (const body of bodies.values()) {
      if (!order.includes(body.id) && body.on) {
        body.on = false;
        body.landed = false;
      }
    }
  };

  const load = () => {
    let difference = 0;
    for (const body of bodies.values()) {
      if (body.on && body.landed) difference += body.sign;
    }
    return difference;
  };

  const targetAngle = () => clamp(load() * 0.62 + pushSide * 0.55, -1, 1) * maxAngle;

  const paint = () => {
    beam.style.transform = `rotate(${angle.toFixed(5)}rad)`;
    for (const body of bodies.values()) {
      const shown = body.alpha > 0.01;
      body.el.style.visibility = shown ? "visible" : "hidden";
      if (!shown) continue;
      const x = arm + body.x - blockWidth / 2;
      const y = -(blockHeight + body.rest + body.drop);
      body.el.style.opacity = body.alpha.toFixed(3);
      body.el.style.transform = `translate(${x.toFixed(2)}px, ${y.toFixed(2)}px) scale(${(
        1 +
        body.squash * 0.5
      ).toFixed(3)}, ${(1 - body.squash).toFixed(3)})`;
    }
    onTilt(maxAngle ? angle / maxAngle : 0);
  };

  /** Lleva todo a su lugar final, sin animar. */
  const settle = () => {
    for (const body of bodies.values()) {
      body.x = body.targetX;
      body.drop = 0;
      body.velocity = 0;
      body.squash = 0;
      body.landed = body.on;
      body.alpha = body.on ? 1 : 0;
    }
    angle = targetAngle();
    spin = 0;
    paint();
  };

  const step = () => {
    for (const body of bodies.values()) {
      if (!body.on) {
        if (body.alpha > 0) {
          body.alpha = Math.max(0, body.alpha - STEP * 6);
          body.drop += STEP * 420;
        }
        continue;
      }

      body.x += (body.targetX - body.x) * Math.min(1, STEP * 11);
      body.squash *= 1 - Math.min(1, STEP * 13);

      if (body.drop > 0 || body.velocity !== 0) {
        body.velocity += GRAVITY * STEP;
        body.drop -= body.velocity * STEP;

        if (body.drop <= 0) {
          const impact = body.velocity;
          body.drop = 0;
          body.squash = Math.min(0.22, impact / 7000);
          spin += body.sign * maxAngle * Math.min(3.2, impact / 480);
          body.landed = true;
          body.velocity = impact > 260 ? -impact * 0.2 : 0;
        }
      }
    }

    spin += (STIFFNESS * (targetAngle() - angle) - DAMPING * spin) * STEP;
    angle += spin * STEP;

    if (Math.abs(angle) > maxAngle) {
      angle = Math.sign(angle) * maxAngle;
      spin *= -0.28;
    }
  };

  const isResting = () => {
    if (Math.abs(spin) > 0.0008 || Math.abs(targetAngle() - angle) > 0.0004) return false;
    for (const body of bodies.values()) {
      if (!body.on && body.alpha > 0) return false;
      if (
        body.on &&
        (body.drop > 0 || body.velocity !== 0 || Math.abs(body.targetX - body.x) > 0.2)
      ) {
        return false;
      }
    }
    return true;
  };

  const tick = (time: number) => {
    carry += Math.min(0.05, (time - lastTime) / 1000);
    lastTime = time;
    while (carry >= STEP) {
      step();
      carry -= STEP;
    }

    if (isResting()) {
      frame = null;
      settle();
      return;
    }

    paint();
    frame = window.requestAnimationFrame(tick);
  };

  const wake = () => {
    if (motionQuery.matches) {
      settle();
      return;
    }
    if (frame !== null || !visible) return;
    lastTime = performance.now();
    carry = 0;
    frame = window.requestAnimationFrame(tick);
  };

  const sleep = () => {
    if (frame === null) return;
    window.cancelAnimationFrame(frame);
    frame = null;
  };

  const resizeObserver = new ResizeObserver(() => {
    measure();
    layout();
    for (const body of bodies.values()) body.x = body.targetX;
    if (frame === null) settle();
  });

  const visibilityObserver = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) wake();
    else sleep();
  });

  measure();
  paint();
  resizeObserver.observe(stage);
  visibilityObserver.observe(stage);

  return {
    sync(needs) {
      order = needs;
      layout();
      wake();
    },
    push(side) {
      if (pushSide === side) return;
      pushSide = side;
      wake();
    },
    destroy() {
      sleep();
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
    },
  };
}
