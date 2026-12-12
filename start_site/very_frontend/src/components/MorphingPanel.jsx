import React from "react";
import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faClose } from "@fortawesome/free-solid-svg-icons";

const logos = [
  { src: "/logos/react.svg", alt: "React" },
  { src: "/logos/python.svg", alt: "Python" },
  { src: "/logos/javascript.svg", alt: "JavaScript" },
  { src: "/logos/django-plain.svg", alt: "Django" },
  { src: "/logos/postcss.svg", alt: "PostCSS" },
  { src: "/logos/android.svg", alt: "Android" },
  { src: "/logos/google.svg", alt: "Google" },
  { src: "/logos/json.svg", alt: "JSON" },
  { src: "/logos/github.svg", alt: "GitHub" },
  { src: "/logos/vscode.svg", alt: "VSCode" },
  { src: "/logos/git.svg", alt: "Git" },
  { src: "/logos/npm.svg", alt: "NPM" },
  // { src: "/logos/vitejs.svg", alt: "Vite"},
  { src: "/logos/nextjs.svg", alt: "Next.js" },
  { src: "/logos/tailwindcss.svg", alt: "Tailwind" },
  { src: "/logos/typescript.svg", alt: "TypeScript" },
  { src: "/logos/nodejs-plain.svg", alt: "Nodejs" },
  // { src: "/logos/html5.svg", alt: "HTML"},
  { src: "/logos/powershell.svg", alt: "PowerShell" },
  { src: "/logos/postgresql.svg", alt: "PostgreSQL" },
  { src: "/logos/linux.svg", alt: "Linux" },
  { src: "/logos/cloudflare.svg", alt: "Cloudflare" },
];

export default function MorphingPanel({ className = "" }) {
  const [showModal, setShowModal] = useState(false);
  const [autoSpin, setAutoSpin] = useState(false);
  const [introPlayed, setIntroPlayed] = useState(false);
  const cubeRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !introPlayed) {
          setIntroPlayed(true); // ✅ mark as played

          // start auto-spin
          setAutoSpin(true);

          // stop after 10s
          setTimeout(() => {
            setAutoSpin(false);
          }, 5000);
        }
      },
      { threshold: 0.1 }
    );

    if (cubeRef.current) observer.observe(cubeRef.current);

    return () => {
      if (cubeRef.current) observer.unobserve(cubeRef.current);
    };
  }, [introPlayed]);

  const getFaceTransform = (index) => {
    const depth = "var(--cube-depth)";

    switch (index) {
      // case 0: return "rotateY(45deg) translateZ(100px)";     // Front
      // case 1: return "rotateY(225deg) translateZ(100px)";   // Back
      // case 2: return "rotateY(135deg) translateZ(100px)";    // Right
      // case 3: return "rotateY(-45deg) translateZ(100px)";   // Left
      // case 4: return "rotateX(90deg) translateZ(100px) rotateZ(-45deg)";    // Top
      // case 5: return "rotateX(-90deg) translateZ(100px) rotateZ(45deg)";   // Bottom
      case 0: return `rotateX(-20deg) rotateY(45deg) translateZ(${depth})`;     // Front
      case 1: return `rotateX(-20deg) rotateY(225deg) translateZ(${depth})`;    // Back
      case 2: return `rotateX(-20deg) rotateY(135deg) translateZ(${depth})`;    // Right
      case 3: return `rotateX(-20deg) rotateY(-45deg) translateZ(${depth})`;    // Left
      case 4: return `rotateX(70deg) translateZ(${depth}) rotateZ(-45deg)`;     // Top 
      case 5: return `rotateX(-110deg) translateZ(${depth}) rotateZ(45deg)`;    // Bottom 
      default: return "";
    }
  };

  // Divide logos into 6 sets (5 logos per face)
  const groupedLogos = Array.from({ length: 6 }, (_, i) =>
    logos.slice(i * 4, i * 4 + 4)
  );

  // Added this to make logos responsive on screens > lg
  const getLogoPosition = (direction) => {
    if (direction > 0) return "calc(50% + var(--logo-radius))";
    if (direction < 0) return "calc(50% - var(--logo-radius))";
    return "50%";
  };

  return (
    <div className="relative flex items-center justify-center w-[205px] h-[205px] xl:h-[240px] xl:w-[240px] [--cube-depth:101px] xl:[--cube-depth:118px] [--logo-radius:55px] xl:[--logo-radius:68px] [--logo-size:34px] xl:[--logo-size:40px]
       perspective-[900px] mx-auto" aria-label="VeryCodedly Logo cube">

      <div className="absolute border-10 top-1/2 left-1/2 w-28 h-28 rounded-full bg-cyan-400/60 blur-3xl -translate-x-1/2 -translate-y-1/2 z-[-1] animate-pulse shadow-[0_0_10px_#00ffe0]" />

      {/* Center logo */}
      <div className="absolute group top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/8 flex items-center justify-center transition duration-500 z-10 opacity-10 
      animate-float hover:opacity-100 drop-shadow-[0_0_10px_#9AE600] rounded-full active:scale-90 active:opacity-100 active:drop-shadow-[0_0_5px_#9AE600]">
        <button className="cursor-pointer select-none -webkit-tap-highlight-color-transparent touch-none"
          onClick={() => setShowModal(true)}
          aria-label="Logo modal button"
          style={{
            transform: "translateZ(0px)",
            // top: "50%",
            // left: "50%",
            transformOrigin: "center",
            transformStyle: "preserve-3d",
            // translate: "-50% -50%",
          }}>

          <Image
            src="/images/favicon-main.svg"
            alt="logo"
            className="object-cover hover:scale-110 transition duration-500 rounded-full"
            width={60}
            height={60}
            priority
            onContextMenu={(e) => e.preventDefault()}
            draggable={false}
          />
        </button>
      </div>

      <div
        ref={cubeRef}
        className={`relative w-full h-full transition-transform duration-[7000ms] group active:[transform:rotateX(-270deg)_rotateY(-390deg)_rotateZ(120deg)] 
            hover:[transform:rotateX(-270deg)_rotateY(-390deg)_rotateZ(120deg)] [transform-style:preserve-3d] will-change-transform
            select-none -webkit-tap-highlight-color-transparent touch-none
          ${autoSpin ? "animate-spin-twice" : ""}`}
      >
        {/* hover:[transform:rotateX(-95deg)_rotateY(-270deg)_rotateZ(58deg)] */}
        {groupedLogos.map((group, faceIndex) => (
          <div
            key={faceIndex}
            className="absolute w-full h-full bg-black/10 border-1 border-black/40 rounded-2xl flex flex-col items-center justify-center gap-2 backdrop-blur-xl ring-3 xl:ring-4 ring-lime-400/30 hover:ring-lime-400/60 active:ring-lime-400/60 inset-0 z-[-1]
                        shadow-[0_15px_20px_rgba(0,0,0,0.6),0_15px_20px_rgba(0,0,0,0.5)] hover:shadow-[0_15px_20px_rgba(0,0,0,0.7),0_25px_30px_rgba(0,0,0,0.6)]
                        select-none -webkit-tap-highlight-color-transparent touch-none"
            style={{ transform: getFaceTransform(faceIndex) }}
          >

            {/* Glow corners */}
            {["top-1 left-1", "top-1 right-1", "bottom-1 left-1", "bottom-1 right-1"].map((pos, i) => (
              <div
                key={i}
                className={`absolute ${pos} w-2 h-2 bg-lime-400 rounded-full blur-sm opacity-80`}
              />
            ))}

            {/* Logos in a circle */}
            {group.map((logo, i) => {
              const angle = (360 / group.length) * i - 90; // Start at top
              const xDirection = Math.round(Math.cos((angle * Math.PI) / 180));
              const yDirection = Math.round(Math.sin((angle * Math.PI) / 180));

              return (
                <Image
                  key={i}
                  src={logo.src}
                  alt={logo.alt}
                  className="object-contain touch-none select-none absolute transition duration-300 hover:drop-shadow-[0_0_4px_#fff] hover:scale-110 hover:opacity-100 opacity-80 active:drop-shadow-[0_0_6px_#fff] active:scale-110 active:opacity-100"
                  style={{
                    left: getLogoPosition(xDirection),
                    top: getLogoPosition(yDirection),
                    transform: "translate(-50%, -50%)",
                    width: "var(--logo-size)",
                    height: "var(--logo-size)",
                    userSelect: 'none',
                    WebkitUserSelect: 'none',
                    WebkitTouchCallout: 'none',
                  }}
                  priority
                  width={35}
                  height={35}
                  onContextMenu={(e) => {e.preventDefault(); e.stopPropagation(); return false;}}
                  draggable={false}
                />
              );
            })}
          </div>
        ))}
      </div>

      {showModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center"
          onClick={() => setShowModal(false)}
          aria-label="Logo cube modal"
        >
          <div
            className="relative bg-black/20 backdrop-blur-md text-white p-4.5 rounded-2xl shadow-lg max-w-md w-[100%] text-center duration-900 transform transition-opacity ease-in-out"
          // onClick={(e) => e.stopPropagation()} // prevent close when clicking modal
          >
            <h2 className="text-lg font-bold mb-2">Core Stack</h2>
            <p className="mb-4 text-gray-300 text-xs">
              <strong>You found the core.</strong> <br />
              These logos are more than tools, they’re the stack that powers this space. We're glad you’re part of it.
            </p>

            <button
              onClick={() => setShowModal(false)}
              aria-label="Logo cube modal close button"
              className="cursor-pointer px-1 py-0.5 bg-lime-600 hover:bg-lime-400 text-black font-extrabold rounded-md transition"
            >
              <FontAwesomeIcon icon={faClose} size="sm" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
