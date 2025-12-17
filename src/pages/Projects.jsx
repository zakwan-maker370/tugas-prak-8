import React from 'react';
import ProjectCard from '../components/ProjectCard';
import project from "../assets/project.png";
import project2 from "../assets/fotoproject.png";
import project3 from "../assets/project-3.png";

const Projects = () => {
  const projects = [
  {
    title: "Portofolio Website ReactVite",
    description:
      "Situs web portofolio yang menampilkan proyek-proyek saya.",
    image: project,
    tech: ["ReactDom", "Node.js", "Tailwindcss"],
  },
  {
    title: "Ruang Ekspresi Website",
    description:
      "RUANG EKSPRESI adalah platform yang dirancang untuk mendukung mahasiswa dalam mengembangkan kreativitas, berkompetisi secara sehat, dan memamerkan karya terbaik mereka.",
    image: project2,
    tech: ["React", "Node.js", "Tailwindcss"],
  },
  {
    title: "My To Do List App",
    description:
      "Web daftar tugas sederhana dengan fitur penambahan dan penghapusan tugas.",
    image: project3,
    tech: ["HTML-DOM", "CSS", "JavaScript"],
  },
];

return (
  <section id="projects" className="min-h-screen bg-gray-50 py-20">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
          My Projects
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Berikut adalah beberapa project yang telah saya kerjakan.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow-lg overflow-hidden hover:-translate-y-2 transition duration-300"
          >
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-48 object-cover"
            />

            <div className="p-6">
              <h3 className="text-xl font-bold mb-2">

                {project.title}
              </h3>

              <p className="text-gray-600 mb-4">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-4">
                {project.tech.map((t, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 text-sm bg-cyan-100 text-cyan-700 rounded-full"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <button className="px-4 py-2 bg-cyan-500 text-white rounded-lg hover:bg-cyan-600 transition">
                Lihat Detail
              </button>
            </div>
          </div>
        ))}
      </div>

    </div>
  </section>
);
};

export default Projects;