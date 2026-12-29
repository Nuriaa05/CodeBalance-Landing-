import type { CSSProperties, ReactNode } from "react";

type Stage = 0 | 1 | 2;

const stageNames = ["Plano", "En obra", "tunegocio.com"];

const slots = [
  { x: 64, y: 94, width: 180, height: 72 },
  { x: 64, y: 180, width: 132, height: 44 },
  { x: 262, y: 94, width: 154, height: 130 },
  { x: 64, y: 244, width: 108, height: 62 },
  { x: 186, y: 244, width: 108, height: 62 },
  { x: 308, y: 244, width: 108, height: 62 },
];

const awning = [280, 303.6, 327.2, 350.8, 374.4];

/** Pieza que cae en su lugar. El retraso solo corre al entrar: al volver atrás se van todas juntas. */
function Piece({ isOn, order = 0, from = "translateY(-46px)", children }: {
  isOn: boolean;
  order?: number;
  from?: string;
  children: ReactNode;
}) {
  const style: CSSProperties = {
    opacity: isOn ? 1 : 0,
    transform: isOn ? "none" : from,
    transformBox: "fill-box",
    transformOrigin: "center",
    transition: isOn
      ? `transform 620ms var(--salto) ${order * 90}ms, opacity 200ms ease ${order * 90}ms`
      : "transform 260ms ease, opacity 180ms ease",
  };

  return <g style={style}>{children}</g>;
}

/** El mismo proyecto en tres momentos: el plano, la obra y el sitio publicado que ya trae consultas. */
export function ProjectStages({ stage, className }: { stage: Stage; className?: string }) {
  const isBuilt = stage >= 1;
  const isLive = stage === 2;

  return (
    <svg
      viewBox="22 0 458 372"
      preserveAspectRatio="xMinYMid meet"
      className={`overflow-visible font-[640] ${className ?? ""}`}
      aria-hidden="true"
    >
      <rect
        x="40" y="40" width="400" height="300" rx="24" fill="var(--azul-hondo)"
        style={{ transform: isBuilt ? "translateY(9px)" : "none", transition: "transform 420ms var(--suave)" }}
      />
      <rect
        x="40" y="30" width="400" height="300" rx="24" stroke="#fff" strokeWidth="3"
        style={{ fill: isBuilt ? "#fff" : "var(--azul)", transition: "fill 360ms ease" }}
      />

      <path d="M40 74h400" stroke={isBuilt ? "var(--cielo)" : "#fff"} strokeWidth={isBuilt ? 2 : 3} />
      {stageNames.map((name, index) => (
        <text
          key={name} x="64" y="59" fontSize="18" fill={index === 0 ? "#fff" : "var(--tinta)"}
          style={{ opacity: stage === index ? 1 : 0, transition: "opacity 240ms ease" }}
        >
          {name}
        </text>
      ))}

      {/* Los huecos del plano se borran al llenarse. El último espera a su pieza hasta publicar. */}
      {slots.map((slot, index) => (
        <rect
          key={`${slot.x}-${slot.y}`} {...slot} rx="12" fill="none" strokeWidth="2.5" strokeDasharray="8 7"
          style={{
            stroke: isBuilt ? "#8fb8ef" : "#fff",
            opacity: stage === 0 || (stage === 1 && index === slots.length - 1) ? 1 : 0,
            transition: "stroke 360ms ease, opacity 300ms ease",
          }}
        />
      ))}

      <g fill="#fff" fontSize="19" textAnchor="middle" style={{ opacity: isBuilt ? 0 : 1, transition: "opacity 200ms ease" }}>
        <text x="154" y="137">Tu negocio</text>
        <text x="130" y="208">Tu objetivo</text>
        <text x="339" y="153">A quién</text>
        <text x="339" y="177">le hablás</text>
      </g>

      <Piece isOn={isBuilt} order={1}>
        <rect x="262" y="94" width="154" height="130" rx="14" fill="var(--cielo)" />
        <rect x="288" y="136" width="102" height="70" fill="#fff" />
        <rect x="300" y="160" width="36" height="28" rx="4" fill="var(--cielo)" />
        <rect x="350" y="160" width="28" height="46" rx="4" fill="var(--tinta)" />
        {awning.map((x, index) => (
          <path
            key={x} d={`M${x} 114h23.6v24a11.8 11.8 0 0 1-23.6 0Z`}
            fill={index % 2 === 0 ? "var(--azul)" : "#fff"}
          />
        ))}
      </Piece>
      <Piece isOn={isBuilt} order={2}>
        <rect x="60" y="90" width="188" height="80" fill="#fff" />
        <text x="64" y="122" fontSize="29" fontWeight="760" letterSpacing="-1" fill="var(--tinta)">Tu proyecto,</text>
        <text x="64" y="156" fontSize="29" fontWeight="760" letterSpacing="-1" fill="var(--tinta)">andando.</text>
      </Piece>
      <Piece isOn={isBuilt} order={3}>
        <rect x="64" y="180" width="132" height="44" rx="13" fill="#d35d42" />
        <rect x="64" y="180" width="132" height="39" rx="13" fill="var(--pomelo)" />
        <text x="130" y="206" textAnchor="middle" fontSize="18" fill="var(--tinta)">Consultar</text>
      </Piece>
      {slots.slice(3).map((slot, index) => {
        // La última pieza queda en el aire durante la obra y encaja recién al publicar.
        const isHanging = index === 2 && !isLive;
        return (
          <Piece key={slot.x} isOn={isBuilt} order={4 + index}>
            <g
              style={{
                transform: isHanging ? "translate(16px, -30px) rotate(9deg)" : "none",
                transformBox: "fill-box",
                transformOrigin: "center",
                transition: "transform 620ms var(--salto)",
              }}
            >
              <rect {...slot} rx="12" fill={index === 2 ? "var(--azul)" : "var(--cielo-suave)"} />
              <rect x={slot.x + 14} y={slot.y + 17} width="48" height="9" rx="4.5" fill={index === 2 ? "#fff" : "var(--azul)"} />
              <rect x={slot.x + 14} y={slot.y + 36} width="78" height="9" rx="4.5" fill={index === 2 ? "#ffffff80" : "var(--cielo)"} />
            </g>
          </Piece>
        );
      })}

      <Piece isOn={isLive} order={3} from="translateY(26px) scale(0.8)">
        <rect x="258" y="4" width="218" height="54" rx="16" fill="#d35d42" />
        <rect x="258" y="4" width="218" height="49" rx="16" fill="var(--pomelo)" />
        <path d="M279 19h24a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5h-13l-8 7v-7h-3a5 5 0 0 1-5-5V24a5 5 0 0 1 5-5Z" fill="var(--tinta)" />
        <text x="322" y="35" fontSize="18" fill="var(--tinta)">Nueva consulta</text>
      </Piece>
      <Piece isOn={isLive} order={5} from="translateY(26px) scale(0.8)">
        <rect x="22" y="256" width="180" height="108" rx="18" fill="var(--tinta)" />
        <text x="40" y="284" fontSize="17" fill="#fff">Consultas</text>
        <path
          d="M42 344 76 334 108 338 142 316 182 296" pathLength="1" fill="none" stroke="var(--pomelo)" strokeWidth="6"
          strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1"
          style={{ strokeDashoffset: isLive ? 0 : 1, transition: isLive ? "stroke-dashoffset 900ms var(--suave) 700ms" : "none" }}
        />
      </Piece>
    </svg>
  );
}
