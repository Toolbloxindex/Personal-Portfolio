import type { Metadata } from "next";
import { ProjectList } from "@/components/ProjectList";
import { learningProjects, majorProjects, sideProjects } from "@/lib/data";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "A timeline of what Tomás Correia has built, including OpenStriker (Agentic STEM Research), BookHero, Veblen, and other projects.",
};

export default function Projects() {
  return (
    <main id="main" className="main container">
      <header className="page-head">
        <h1 className="page-title">Projects</h1>
      </header>
      <section className="exp-block">
        <h2 className="section-head">Major Projects</h2>
        <ProjectList items={majorProjects} />
      </section>
      <section className="exp-block">
        <h2 className="section-head">Side Projects</h2>
        <ProjectList items={sideProjects} />
      </section>
      <section className="exp-block">
        <h2 className="section-head">Learning Projects</h2>
        <ProjectList items={learningProjects} />
      </section>
    </main>
  );
}
