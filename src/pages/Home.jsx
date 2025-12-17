import React from 'react';
import profile from "../assets/foto.jpeg";

const Home = ({ setCurrentPage }) => {
  return (
    <section className="min-h-screen flex items-center bg-gradient-to-br from-[#0f172a] to-[#020617]">
      <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-10">
        
        {/* TEXT - KIRI */}
        <div className="md:w-1/2 text-center md:text-left">
          <h1 className="text-4xl md:text-6xl font-bold text-white">
            Hi, Saya <span className="text-cyan-400">Zakwan Diaul Ikhsan</span>
          </h1>

          <p className="mt-4 text-gray-300 text-lg">
            Teknologi Website | UI/UX
          </p>
          <p className="mt-4 text-gray-400 max-w-xl">
            Saya adalah mahasiswa Universitas Ahmad Dahlan yang tertarik dalam menciptakan website modern dan responsif. 
            Dengan keahlian di JavaScript, React, dan Tailwind CSS, saya terus belajar dan berkembang untuk memberikan solusi terbaik. Saya percaya bahwa setiap project adalah kesempatan untuk grow dan improve skills saya.
          </p>

          <p className="mt-4 text-gray-400 max-w-xl">
            .
          </p>

          <div className="mt-6 flex gap-4 justify-center md:justify-start">
            <button
            onClick={() => setCurrentPage('projects')} 
            className="relative px-6 py-3 rounded-xl bg-cyan-500 text-white shadow-lg hover:shadow-cyan-500/50 hover:scale-105 transition">
              Lihat Projects
            </button>

            <button
            onClick={() => setCurrentPage('contact')} 
            className="relative px-6 py-3 rounded-xl bg-cyan-500 text-white shadow-lg hover:shadow-cyan-500/50 hover:scale-105 transition">
              Hubungi Saya
            </button>
          </div>
        </div>

        {/* FOTO - KANAN */}
        <div className="relative">
        <div className="absolute inset-0 rounded-full blur-xl bg-cyan-500/50"></div>
          <img
            src={profile} 
            alt="Foto Zakwan"
            className="relative w-72 h-72 rounded-full object-cover border-4 border-cyan-400"
          />
        </div>

      </div>
    </section>
  );
};

export default Home;