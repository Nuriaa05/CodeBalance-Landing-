"use client";

import { useState } from "react";
import { Pause, Play } from "lucide-react";
import {
  siAstro,
  siDocker,
  siExpo,
  siExpress,
  siGit,
  siGithub,
  siJest,
  siMysql,
  siNestjs,
  siNodedotjs,
  siPostgresql,
  siPrisma,
  siRadixui,
  siReact,
  siRedis,
  siSequelize,
  siSocketdotio,
  siSqlite,
  siSwagger,
  siTailwindcss,
  siTypeorm,
  siTypescript,
  siVercel,
  siVite,
  siVitest,
  type SimpleIcon,
} from "simple-icons";

type Technology = { name: string; icon: SimpleIcon };

const technologies: Technology[] = [
  { name: "React", icon: siReact },
  { name: "TypeScript", icon: siTypescript },
  { name: "Tailwind CSS", icon: siTailwindcss },
  { name: "Astro", icon: siAstro },
  { name: "Vite", icon: siVite },
  { name: "Radix UI", icon: siRadixui },
  { name: "Node.js", icon: siNodedotjs },
  { name: "Express", icon: siExpress },
  { name: "NestJS", icon: siNestjs },
  { name: "Socket.io", icon: siSocketdotio },
  { name: "Swagger", icon: siSwagger },
  { name: "Expo", icon: siExpo },
  { name: "PostgreSQL", icon: siPostgresql },
  { name: "MySQL", icon: siMysql },
  { name: "SQLite", icon: siSqlite },
  { name: "Redis", icon: siRedis },
  { name: "Prisma", icon: siPrisma },
  { name: "TypeORM", icon: siTypeorm },
  { name: "Sequelize", icon: siSequelize },
  { name: "Vitest", icon: siVitest },
  { name: "Jest", icon: siJest },
  { name: "Git", icon: siGit },
  { name: "GitHub", icon: siGithub },
  { name: "Docker", icon: siDocker },
  { name: "Vercel", icon: siVercel },
];

export function TechMarquee() {
  const [isPaused, setIsPaused] = useState(false);

  return (
    <div className="mt-20 border-t-2 border-tinta/12 py-10 lg:mt-32 lg:py-12">
      <div className="contenedor flex items-center justify-between gap-6">
        <p className="max-w-[42rem] text-lg text-pretty lg:text-xl">
          <span className="font-[640]">La tecnología se elige según el proyecto.</span>{" "}
          <span className="text-grafito">Priorizamos rendimiento y que pueda crecer. Con esto trabajamos:</span>
        </p>
        <button
          type="button"
          onClick={() => setIsPaused((prev) => !prev)}
          aria-label={isPaused ? "Reanudar la lista de tecnologías" : "Pausar la lista de tecnologías"}
          className="pesa pesa-clara pesa-boton grid h-11 w-11 shrink-0 place-items-center pb-1 motion-reduce:hidden"
        >
          {isPaused ? (
            <Play className="h-4 w-4 fill-current" aria-hidden="true" />
          ) : (
            <Pause className="h-4 w-4 fill-current" aria-hidden="true" />
          )}
        </button>
      </div>
      <div className="cinta-marco mt-8 overflow-hidden motion-reduce:overflow-x-auto">
        <div className="cinta flex w-max" style={isPaused ? { animationPlayState: "paused" } : undefined}>
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0 gap-11 pr-11">
              {technologies.map((technology) => (
                <li key={technology.name} className="flex items-center gap-3 text-xl font-[640] tracking-[-0.02em]">
                  <svg viewBox="0 0 24 24" className="h-6 w-6 text-azul" aria-hidden="true">
                    <path d={technology.icon.path} fill="currentColor" />
                  </svg>
                  {technology.name}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </div>
  );
}
