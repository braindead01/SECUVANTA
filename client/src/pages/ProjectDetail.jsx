import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ExternalLink, Github, ArrowLeft } from 'lucide-react';
import { api } from '../api/axios';

export default function ProjectDetail() {
  const { slug } = useParams();
  const [project, setProject] = useState(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    api
      .get(`/projects/${slug}`)
      .then((r) => setProject(r.data.data))
      .catch(() => setError(true));
  }, [slug]);

  if (error) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-24 text-center">
        <h2 className="text-2xl font-bold text-white">Project not found</h2>
        <Link to="/portfolio" className="mt-4 inline-block text-blue-400 hover:underline">
          ← Back to Portfolio
        </Link>
      </div>
    );
  }

  if (!project) return <div className="py-24 text-center text-slate-400">Loading project...</div>;

  return (
    <div className="mx-auto max-w-4xl px-6 py-20">
      <Link to="/portfolio" className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white">
        <ArrowLeft className="h-4 w-4" /> Back to Portfolio
      </Link>
      <div className="glass mt-6 rounded-3xl p-8 md:p-10">
        <div className="flex items-center gap-3">
          <span className="text-xs font-semibold text-blue-400">{project.category}</span>
          {project.isDemo && (
            <span className="rounded bg-purple-500/20 px-2 py-0.5 text-xs text-purple-300">
              Demonstration Project
            </span>
          )}
        </div>
        <h1 className="mt-3 text-3xl font-bold text-white md:text-4xl">{project.title}</h1>
        <p className="mt-4 leading-relaxed text-slate-300">{project.description}</p>
        <div className="mt-6 flex flex-wrap gap-2">
          {project.techStack.map((t) => (
            <span key={t} className="rounded-md bg-white/10 px-3 py-1 text-xs text-slate-200">
              {t}
            </span>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap gap-4">
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-500">
              Live Demo <ExternalLink className="h-4 w-4" />
            </a>
          )}
          {project.githubUrl && (
            <a href={project.githubUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/5">
              Source Code <Github className="h-4 w-4" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
