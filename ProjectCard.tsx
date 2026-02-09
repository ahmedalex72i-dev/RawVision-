import React from 'react';
import { Project } from '../types.ts';
import { ExternalLink, Instagram, Facebook } from 'lucide-react';

interface ProjectCardProps {
  project: Project;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  return (
    <div className="group relative overflow-hidden rounded-2xl bg-slate-800 transition-all duration-500 hover:shadow-2xl hover:shadow-purple-500/20 active:scale-95 cursor-pointer h-[400px]">
      <a 
        href={project.link} 
        target="_blank" 
        rel="noopener noreferrer"
        className="block w-full h-full"
      >
        {/* Background Image - Initial state is slightly zoomed in, zooms out on hover */}
        <div className="absolute inset-0 z-0">
          <img 
            src={project.imageUrl} 
            alt={project.title}
            className="w-full h-full object-cover transition-transform duration-1000 scale-110 group-hover:scale-100"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent opacity-80" />
        </div>

        {/* Content Overlay */}
        <div className="absolute inset-0 z-10 p-6 flex flex-col justify-end">
          <div className="flex items-center gap-2 mb-2 transition-all duration-500 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100">
            <span className="px-3 py-1 text-xs font-medium rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30 backdrop-blur-sm">
              {project.category}
            </span>
            {project.platform === 'instagram' ? (
              <Instagram className="w-4 h-4 text-pink-400" />
            ) : (
              <Facebook className="w-4 h-4 text-blue-400" />
            )}
          </div>
          
          {/* Title with subtle up-and-down animation on hover */}
          <h3 className="text-2xl font-bold text-white mb-2 transition-all duration-500 group-hover:text-purple-300 group-hover:animate-[float_3s_ease-in-out_infinite] translate-y-4 group-hover:translate-y-0">
            {project.title}
          </h3>
          
          <p className="text-slate-300 text-sm mb-4 opacity-0 group-hover:opacity-100 transition-all duration-700 translate-y-4 group-hover:translate-y-0 line-clamp-2 delay-75">
            {project.description}
          </p>

          <div className="flex items-center gap-2 text-white font-semibold opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0 delay-150">
            <span className="text-sm">View Project</span>
            <ExternalLink className="w-4 h-4" />
          </div>
        </div>

        {/* Shine effect */}
        <div className="absolute -inset-full top-0 block w-1/2 h-full z-20 bg-gradient-to-r from-transparent via-white/10 to-transparent -skew-x-12 group-hover:animate-shine" />
      </a>
      
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }
      `}</style>
    </div>
  );
};

export default ProjectCard;