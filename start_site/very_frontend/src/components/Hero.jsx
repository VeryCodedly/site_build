"use client";

import React from 'react';
import Link from 'next/link';
import { Typewriter } from 'react-simple-typewriter';
import MorphingPanel from "./MorphingPanel.jsx";

export default function Hero() {
  return (
    <section className="bg-transparent min-h-screen w-full max-w-7xl overflow-hidden mx-auto flex flex-wrap gap-8 items-center py-22 px-5 sm:px-12 md:px-14 md:py-18 lg:py-10 lg:px-16 xl:px-10 xl:py-4">
      {/* <section className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center py-16 px-14 md:px-14"> */}
      <div className="flex-1 space-y-6 z-20 mx-auto md:items-center ml-2 sm:ml-0">
        {/* <div className="min-h-[230px] w-[400px] flex relative"> */}
        {/* <div className="w-full max-w-[400px] min-w-[180px] min-h-[180px] sm:min-h-[180px] md:min-h-[230px] flex relative"> */}
        <div className="w-full max-w-[340px] sm:max-w-[400px] xl:max-w-[500px] min-h-[180px] min-w-[300px] sm:min-h-[230px] xl:min-h-[270px] sm:min-w-[400px] flex relative">
          <h1 className="hero text-[2.9rem] sm:text-6xl md:text-6xl lg:text-6xl xl:text-7xl text-white font-extrabold leading-tight">
            <span className="hero opacity-25 w-full max-w-[400px] xl:max-w-[500px] min-h-[180px] min-w-[300px] sm:min-h-[230px] xl:min-h-[270px] sm:min-w-[400px] flex absolute">
              Ready to see what's next in Tech?
            </span>
            <Typewriter
              words={["Ready to see what's next in Tech? "]}
              // cursor
              // cursorStyle="|"
              typeSpeed={20}
            // deleteSpeed={50}
              delaySpeed={0}
            />
          </h1>
        </div>
        <p className="w-full max-w-[320px] sm:max-w-[395px] xl:max-w-[450px] text-gray-400 text-md sm:text-lg tracking-tighter sm:tracking-tighter leading-snug">
          What you need to know, straight to the point from <span className='text-lime-400/90'>VeryCodedly.</span>
        </p>
        <div className="flex space-x-4">
          <Link href="/learn" aria-label="Learn Page button" className="xl:text-lg font-bold sm:font-bold border-3 xl:border-4 border-gray-500/100 bg-lime-400 text-black px-6 xl:px-8 py-1 xl:py-1.5 rounded-full hover:bg-white active:bg-white hover:text-black
            active:text-black shadow-[0_4px_0_0_#39ff14] hover:shadow-[0_2px_0_0_#39ff14] active:shadow-[0_2px_0_0_#00ff00] active:translate-y-1.5 hover:translate-y-0.5 transition-all duration-200">
            <span className="lg:hidden">Learn</span>
            <span className="hidden lg:inline">Start Learning</span>
          </Link>
          <Link href="/read" aria-label="Read Page button" className="xl:text-lg hover:font-semibold border-3 xl:border-4 border-gray-500/100 px-7 xl:px-8 py-1 xl:py-1.5 rounded-full text-white hover:bg-white active:bg-white hover:text-black
            active:text-black shadow-[0_4px_0_0_#39ff14] hover:shadow-[0_2px_0_0_#39ff14] active:shadow-[0_2px_0_0_#00ff00] active:translate-y-1.5 hover:translate-y-0.5 transition-all duration-200">
            <span className="lg:hidden">Read</span>
            <span className="hidden lg:inline">Read Something</span>
          </Link>
        </div>
      </div>

      <div className="flex-1 items-center justify-center w-full px-8 sm:px-10 lg:px-0 mt-14 py-22 sm:py-16 md:py-12 lg:py-0 lg:mt-0">
        <MorphingPanel />
      </div>

      {/* Uncomment below to add morphing code + symbols + logos */}
      {/* <div className="absolute inset-0 flex items-center justify-center text-lime-400 text-lg"> */}
      {/* [ Morphing Code + Symbols + Logos Here ] */}
      {/* </div> */}
      {/* </div> */}
    </section>
  );
}