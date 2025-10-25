import React, { useState, useRef } from "react";

const instructions = `Give the  description and the theory you need to add to the right side panel
`;

function RightCard({ children, title, header }) {
  return (
    <div className="bg-[#202328] rounded-xl p-5 shadow-[0_8px_30px_rgba(0,0,0,0.6)]">
      {header && <div className="flex justify-between items-center mb-3">{header}</div>}
      <h3 className="text-white font-semibold mb-3">{title}</h3>
      {children}
    </div>
  );
}

function Tabs() {
  const [tab, setTab] = useState("About Me");
  const content = {
    "About Me": `Hello! I'm Tanmay, student of D.Y.Patil College (BE Computer). I would love to work with the team and gain new experiences.`,
    "Experiences": `• Lead a group for MERN Stack Internship project.`,
    "Skills": `Python, Java, C++, HTML, CSS, JavaScript, React, MYSQL.`,
  };
  return (
    <div>
      <div className="flex gap-3 mb-4">
        {["About Me", "Experiences", "Skills"].map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-4 py-2 rounded-full text-sm font-medium ${tab===t ? "bg-[#111827] text-white shadow-[0_6px_18px_rgba(0,0,0,0.6)]" : "bg-[#2b2f33] text-gray-300"}`}
          >
            {t}
          </button>
        ))}
      </div>
      <div className="text-gray-300 whitespace-pre-line">{content[tab]}</div>
    </div>
  );
}

function Gallery() {
  const [images, setImages] = useState([
    "/public/Screenshot 2025-10-25 185901.png ","public/Screenshot 2025-10-25 185927.png",
  ]);
  const fileRef = useRef();
  function addImage(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setImages((s) => [...s, reader.result]);
    };
    reader.readAsDataURL(file);
    fileRef.current.value = null;
  }
  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div className="bg-[#111827] px-4 py-2 rounded-full text-white">Gallery</div>
        <div className="flex items-center gap-3">
          <label className="bg-[#27303a] px-4 py-2 rounded-full text-sm cursor-pointer">
            + ADD IMAGE
            <input ref={fileRef} onChange={addImage} type="file" accept="image/*" className="hidden" />
          </label>
          <div className="p-2 rounded-full bg-[#1b2630]">◀</div>
          <div className="p-2 rounded-full bg-[#334655]">▶</div>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-4">
        {images.map((src, idx) => (
          <div key={idx} className="h-28 rounded-lg overflow-hidden bg-gray-800 flex items-center justify-center">
            <img src={src} alt={"img"+idx} className="object-cover h-full w-full" />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <div className="min-h-screen p-8 bg-[#0b0d0f] text-white">
      <div className="max-w-6xl mx-auto grid grid-cols-12 gap-8 items-start">
        {/* Left instruction panel (empty area requirement: keep left half empty visually but showing the instructions card) */}
        <div className="col-span-7">
          <div className="bg-[#24292d] rounded-2xl p-6 border border-[#5b6a77] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.02)]">
            <div className="rounded-lg p-6 bg-[#2b3034] text-gray-200 leading-6" style={{height: "70vh", overflow: "auto"}}>
              <pre className="whitespace-pre-wrap">{instructions}</pre>
            </div>
          </div>
        </div>

        {/* Right widgets */}
        <div className="col-span-5 space-y-6">
          <RightCard title="" header={<div className="flex-1"><div className="flex justify-end"><div className="rounded-full bg-[#111827] px-4 py-2">?</div></div></div>}>
            <Tabs />
          </RightCard>

          <RightCard title="Gallery" header={<div className="flex items-center justify-between w-full"><div></div></div>}>
            <Gallery />
          </RightCard>
        </div>
      </div>
    </div>
  );
}
