import React from 'react';

const ProjectCard = ({ project }) => {
  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300">
      <div className="h-48 bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center">
        <span className="text-white text-6xl font-bold">{project.icon}</span>
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-2">{project.title}</h3>
        <p className="text-gray-600 mb-4">{project.description}</p>
        <div className="flex flex-wrap gap-2 mb-4">
          {project.technologies.map((tech, index) => (
            <span
              key={index}
              className="px-3 py-1 bg-cyan-100 text-cyan-700 rounded-full text-sm"
            >
              {tech}
            </span>
          ))}
        </div>
        <button className="inline-block bg-cyan-500 text-white px-4 py-2 rounded hover:bg-cyan-600 transition-colors">
          Lihat Detail
        </button>
      </div>
    </div>
  );
};

export default ProjectCard;