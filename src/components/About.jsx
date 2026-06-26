import { MapPin, FileText } from "lucide-react";
import { profile } from "../data";
import SectionHeading from "./SectionHeading";

export default function About() {
  return (
    <section id="about" className="py-24 sm:py-28 bg-bg">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading path="~/about" title="A bit more about me" subtitle="cat README.md" />

        <div className="mt-12 grid lg:grid-cols-[1fr_320px] gap-8">
          <div className="rounded-xl border border-border bg-surface overflow-hidden">
            <div className="flex items-center gap-2 px-5 py-3 bg-surface-2 border-b border-border font-mono text-xs text-text-dim">
              <FileText size={14} className="text-cyan" />
              README.md
            </div>
            <div className="p-6 sm:p-8 space-y-4">
              {profile.bio.map((paragraph, i) => (
                <p key={i} className="text-base leading-relaxed text-text">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-border bg-surface p-6 h-fit">
            <h3 className="font-mono text-xs uppercase tracking-widest text-cyan mb-4">
              // quick facts
            </h3>
            <dl className="space-y-4 font-mono text-sm">
              <div className="flex items-start gap-2.5">
                <MapPin size={15} className="text-text-dim mt-0.5 shrink-0" />
                <div>
                  <dt className="text-text-dim text-xs">location</dt>
                  <dd className="text-text-bright">{profile.location}</dd>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <span className="text-text-dim mt-0.5 shrink-0 w-[15px] text-center">@</span>
                <div>
                  <dt className="text-text-dim text-xs">role</dt>
                  <dd className="text-text-bright">{profile.role}</dd>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <span className="w-2 h-2 rounded-full bg-green mt-1.5 shrink-0" />
                <div>
                  <dt className="text-text-dim text-xs">status</dt>
                  <dd className="text-text-bright">Open to opportunities</dd>
                </div>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
