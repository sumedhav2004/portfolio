import type { Project } from "@/src/data/projects";
import { ArrowUpRight, ExternalLink, Link2 } from "lucide-react";
import Link from "next/link";
import { FaGithub } from "react-icons/fa";

interface TombstoneProps {
  project: Project;
  index: number;
}

export default function Tombstone({
  project,
  index,
}: TombstoneProps) {
  return (
    <article className="relative h-full w-full">

      {/* Ground contact shadow */}
      <div
        className="absolute bottom-0 left-[5%] w-[90%] h-[7%]"
        style={{
          background:
            "radial-gradient(ellipse, rgba(0,0,0,0.85), transparent 70%)",
          filter: "blur(5px)",
        }}
      />

      {/* Tombstone artwork */}
      <img
        src="/themes/magic/elements/graveyard/tombstone.png"
        alt=""
        draggable={false}
        className="
          absolute inset-0
          h-full w-full
          object-fill
          pointer-events-none
          select-none
        "
      />

      {/* Project inscription */}
      <div
        className="
          absolute
          top-[26%]
          bottom-[23%]
          left-[30%]
          right-[27%]
          flex flex-col
          items-center justify-center
          text-center font-serif
        "
        style={{
          color: "#c1c4c9",
          textShadow: "0px 2px 2px #10151e",
        }}
      >
        {/* Project number */}
        <span className="text-[11px] tracking-[0.25em] opacity-70">
          PROJECT {String(index + 1).padStart(2, "0")}
        </span>

        {/* Project name */}
        <h3 className="mt-3 text-[18px] font-bold leading-tight">
          {project.name}
        </h3>

        <div className="my-2 flex w-full items-center justify-center gap-2">
            {project.deployedLink && (
                <a
                href={project.deployedLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit deployed project"
                className="hover:text-primary"
                >
                  <ExternalLink size={24} />
                </a>
            )}
            {project.githubLink && (
                <a
                href={project.githubLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit deployed project"
                className="hover:text-primary"
                >
                  <FaGithub size={24} />
                </a>
            )}
        </div>

        {/* Decorative separator */}
        <div className="my-3 flex w-full items-center gap-2">
          <div className="h-px flex-1 bg-slate-400/40" />
          <span className="text-[10px]">◆</span>
          <div className="h-px flex-1 bg-slate-400/40" />
        </div>

        {/* Technologies */}
        <div className="flex flex-wrap justify-center gap-x-2 gap-y-1">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="text-[11px] opacity-80 rounded-md border p-1"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}