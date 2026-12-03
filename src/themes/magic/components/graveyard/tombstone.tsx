import type { Project } from "@/src/data/projects";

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
          top-[36%]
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
        <h2 className="mt-3 text-[24px] font-bold leading-tight">
          {project.name}
        </h2>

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
              className="text-[11px] opacity-80"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}