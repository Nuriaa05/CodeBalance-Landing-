"use client";

import { useCallback, useState } from "react";
import { Play } from "lucide-react";
import { CheckoutVisual, StockVisual } from "@/components/landing/case-visuals";
import { VideoDialog, type ProjectVideo } from "@/components/landing/video-dialog";
import { Button } from "@/components/ui/button";
import { SERVICE_TONES } from "./tone";

const systems = [
  {
    videoId: "3Svtx7zdaRU",
    title: "Sistema administrativo de stock",
    text: "Muestra las ventas de la semana y marca qué productos están por agotarse.",
    Visual: StockVisual,
  },
  {
    videoId: "xLqZuCoOkx8",
    title: "Lozano Congelados",
    text: "La caja del local: se arma la venta, se cobra y queda registrada. Podés probar esta muestra.",
    Visual: CheckoutVisual,
  },
];

export function SystemsExample() {
  const [video, setVideo] = useState<ProjectVideo | null>(null);
  const closeVideo = useCallback(() => setVideo(null), []);

  return (
    <section
      id="ejemplo"
      className={`nivela-seccion pb-20 pt-[calc(clamp(40px,9vw,130px)+2rem)] lg:pb-28 ${SERVICE_TONES.sistemas.example}`}
    >
      <div className="contenedor">
        <h2 className="titular titulo-interior">Estos dos ya están en uso.</h2>
        <ul className="mt-10 grid grid-cols-[minmax(0,1fr)] gap-x-10 gap-y-16 lg:mt-12 lg:grid-cols-2">
          {systems.map(({ videoId, title, text, Visual }) => (
            <li key={videoId} className="group flex flex-col gap-8">
              <Visual />
              <div className="lg:mt-auto">
                <h3 className="text-2xl font-[720] tracking-[-0.025em] [font-stretch:106%]">{title}</h3>
                <p className="mt-2 max-w-[30rem] text-[1.0625rem] leading-relaxed text-pretty">{text}</p>
                <Button type="button" variant="tinta" className="mt-5" onClick={() => setVideo({ title, videoId })}>
                  <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                  Verlo en uso
                  <span className="sr-only">: {title}</span>
                </Button>
              </div>
            </li>
          ))}
        </ul>
      </div>
      <VideoDialog video={video} onClose={closeVideo} />
    </section>
  );
}
