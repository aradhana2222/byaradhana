"use client";

import { Github, Linkedin, Mail } from "lucide-react";

export default function Portfolio() {
  return (
    <main className="min-h-screen bg-black text-white w-full px-6 md:px-24 py-16">
      {/* HERO */}
      <section className="max-w-5xl mx-auto">
        <h1 className="text-4xl md:text-6xl font-bold">Aradhana</h1>
        <p className="mt-4 text-xl text-gray-300">
          Backend / AI Engineer · RAG · Python · Systems
        </p>
        <p className="mt-6 text-gray-400 max-w-2xl">
I’m a Full-Stack Developer focused on backend engineering and AI-driven solutions. I build scalable systems, design robust APIs, and integrate intelligent features that make applications efficient and impactful.
        </p>
        <div className="flex gap-4 mt-8">
          <a href="https://github.com/aradhana2222" target="_blank" className="hover:text-gray-300"><Github /></a>
          <a href="https://linkedin.com/in/isaradhana" target="_blank" className="hover:text-gray-300"><Linkedin /></a>
          <a href="mailto:mishraaradhana2222@gmail.com" className="hover:text-gray-300"><Mail /></a>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="mt-24 max-w-6xl mx-auto">
        <h2 className="text-3xl font-semibold mb-10">Projects</h2>

        <div className="grid md:grid-cols-2 gap-10">
          {/* Project Card */}
          

          <div className="border border-gray-800 rounded-2xl p-6 hover:border-gray-600 transition">
<video
  src="/extension-demo.mov"
  controls
  autoPlay={false}
  muted
  loop
  className="mb-4 aspect-video rounded-xl w-full shadow-lg"
/>
            <h3 className="text-xl font-semibold">Chrome Extension – AI Translator</h3>
            <p className="mt-3 text-gray-400">
              A Chrome extension for real-time text translation using background scripts and popup UI.
            </p>
            <ul className="mt-4 text-gray-400 list-disc ml-5 space-y-1">
              <li>Popup + content script architecture</li>
              <li>Clean UI with fast response</li>
            </ul>
            <div className="flex gap-4 mt-6 text-sm">
              <a href="https://github.com/aradhana2222/Translate" className="underline">GitHub</a>
      
            </div>
          </div>

          <div className="border border-gray-800 rounded-2xl p-6 hover:border-gray-600 transition">
<video
  src="/yoursana-website.mov"
  controls
  autoPlay={false}
  muted
  loop
  className="mb-4 aspect-video rounded-xl w-full shadow-lg"
/>
            <h3 className="text-xl font-semibold">Clothing Brand Website</h3>
            <p className="mt-3 text-gray-400">
              Production-ready clothing brand website deployed on Vercel with responsive UI.
            </p>
            <ul className="mt-4 text-gray-400 list-disc ml-5 space-y-1">
              <li>Next.js + Tailwind</li>
              <li>Product carousel & variants</li>
              <li>Live deployment</li>
            </ul>
            <div className="flex gap-4 mt-6 text-sm">
              <a href="https://yoursana-website.vercel.app/" className="underline">Live Site</a>
              <a href="https://github.com/aradhana2222/yoursana-website" className="underline">GitHub</a>
            </div>
          </div>

          <div className="border border-gray-800 rounded-2xl p-6 hover:border-gray-600 transition">
<video
  src="/Aimouse.mov"
  controls
  autoPlay={false}
  muted
  loop
  className="mb-4 aspect-video rounded-xl w-full shadow-lg"
/>
            <h3 className="text-xl font-semibold">AI Virtual Mouse</h3>
            <p className="mt-3 text-gray-400">
              Hand gesture-based virtual mouse using computer vision and real-time tracking.
            </p>
            <ul className="mt-4 text-gray-400 list-disc ml-5 space-y-1">
              <li>OpenCV & hand landmark detection</li>
              <li>Gesture-based click & movement</li>
              <li>Real-time performance optimization</li>
            </ul>
            <div className="flex gap-4 mt-6 text-sm">
              <a href="https://github.com/aradhana2222/Ai_virtual_mouse" className="underline">GitHub</a>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="mt-32 text-gray-500 text-sm max-w-6xl mx-auto">
        © {new Date().getFullYear()} Aradhana · Built with Next.js
      </footer>
    </main>
  );
}
