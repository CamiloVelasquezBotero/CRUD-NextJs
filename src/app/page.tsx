"use client"
import { useState } from "react";
import Aside from "@/components/Aside";

export default function Home() {
  const [started, setStarted] = useState(false)

  return (
    <div className="flex h-screen w-full bg-slate-200 overflow-hidden relative">

      <Aside />
      <main className="flex-1 overflow-y-auto p-8">
        <div className="text-slate-800 font-bold text-3xl">
          Dashboard / CRUD Area
        </div>
      </main>

      {/* Modal Welcome */}
      <div className={`fixed inset-0 bg-black/90 backdrop-blur-sm flex items-center justify-center z-50 gap-30 transition-opacity duration-500
          ${started ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
      >

        <div className="logo">
          <img src="favicon.ico" alt="LogoPage" className="w-100 hover:scale-101 transition-all rounded-full" />
        </div>

        <div className="bg-slate-900 p-8 max-w-2xl text-center rounded-2xl shadow-2xl">
          <h1 className="font-black text-2xl mb-10 text-white">Welcome to the CRUD</h1>
          <h3 className="font-bold text-xl mb-5 text-white">Technologies used in this CRUD</h3>
          <div className="flex gap-10">
            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" alt="react logo"
              className="w-10 hover:shadow-lg shadow-slate-100/30 rounded-2xl hover:scale-105 transition-all cursor-pointer " />
            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg" alt="nextjs logo"
              className="w-10 hover:shadow-lg shadow-slate-100/30 rounded-2xl hover:scale-105 transition-all cursor-pointer" />
            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" height="35" alt="javascript logo"
              className="w-10 hover:shadow-lg shadow-slate-100/30 rounded-2xl hover:scale-105 transition-all cursor-pointer" />
            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" height="35" alt="typescript logo"
              className="w-10 hover:shadow-lg shadow-slate-100/30 rounded-2xl hover:scale-105 transition-all cursor-pointer" />
            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg" height="35" alt="postgresql logo"
              className="w-10 hover:shadow-lg shadow-slate-100/30 rounded-2xl hover:scale-105 transition-all cursor-pointer" />
          </div>

          <button
            className="mt-10 cursor-pointer px-5 py-2 rounded-xl bg-blue-500 text-white font-semibold tracking-wide hover:scale-105 hover:bg-blue-900 transition-all duration-300 shadow-md"
            onClick={() => setStarted(true)}
          >
            Ingresar al CRUD
          </button>
        </div>
      </div>

    </div>
  );
}
