import { ExternalLink, FolderGit2 } from "lucide-react";
import { GithubIcon } from "./icons";
import { projects } from "../data";
import SectionHeading from "./SectionHeading";

export default function Projects() {
  return (
    <section id="projects" className="py-24 sm:py-28 bg-surface/40">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading path="~/projects" title="Things I've built" subtitle="ls -la" />

        <div className="grid sm:grid-cols-2 gap-5 mt-12">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project }) {
  const isDeployed = project.status === "deployed";

  return (
    <article className="group rounded-xl border border-border bg-surface hover:border-cyan/50 transition-colors p-6 flex flex-col">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2 font-mono text-xs text-text-dim">
          <FolderGit2 size={14} className="text-cyan" />
          {project.name}/
        </div>
        <span
          className={`font-mono text-[11px] px-2 py-0.5 rounded-full border ${
            isDeployed
              ? "border-green/40 text-green bg-green/10"
              : "border-amber/40 text-amber bg-amber/10"
          }`}
        >
          {isDeployed ? "deployed" : "in progress"}
        </span>
      </div>

      <h3 className="font-mono font-semibold text-lg text-text-bright mb-2 group-hover:text-cyan transition-colors">
        {project.title}
      </h3>
      <p className="text-sm text-text leading-relaxed mb-4 flex-1">{project.description}</p>

      <div className="flex flex-wrap gap-2 mb-5">
        {project.stack.map((tech) => (
          <span
            key={tech}
            className="font-mono text-[11px] px-2 py-1 rounded-md bg-surface-2 text-text-dim border border-border"
          >
            {tech}
          </span>
        ))}
      </div>

      <div className="flex items-center gap-4 font-mono text-sm border-t border-border pt-4">
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-text-bright hover:text-cyan transition-colors"
        >
          <GithubIcon size={15} />
          source
        </a>
        {project.demo && (
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-text-bright hover:text-cyan transition-colors"
          >
            <ExternalLink size={15} />
            live demo
          </a>
        )}
      </div>
    </article>
  );
}
