"use client";

import Image from 'next/image';
import Link from 'next/link';
import { useState, useRef, useEffect } from 'react';
import useScrollShadow from '../hooks/useScrollShadow';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTimes, faEllipsisV, faCartShopping } from '@fortawesome/free-solid-svg-icons';

export default function Header() {
  const isScrolled = useScrollShadow();
  const [menuOpen, setMenuOpen] = useState(false);

  const [show, setShow] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  const menuRef = useRef();
  const buttonRef = useRef();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > lastScrollY) {
        setShow(false); // scrolling down → hide
      } else {
        setShow(true); // scrolling up → show
      }
      setLastScrollY(window.scrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  // Handle click outside to close menu
  useEffect(() => {
    const handleClickOutside = (event) => {
      const menu = menuRef.current;
      const button = buttonRef.current;
      if (menu && button && !menu.contains(event.target) && !button.contains(event.target)) {
        setMenuOpen(false);
      }
    };

    if (menuOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [menuOpen]);


  return (
    <header className={`sticky top-0 z-50 px- py-0 rounded-b-2xl bg-black/20 backdrop-blur-lg flex justify-between items-center transition-transform duration-300
    ${isScrolled ? 'shadow-md shadow-gray-50/10 transition-shadow duration 300' : ''}
    ${show ? "translate-y-0" : "-translate-y-full"}`}>
      {/* <div className="m-0 b-0 p-0"> */}
      <Link href="/" className="flex items-center space-x-1 focus:outline-none focus-visible:ring-1 focus-visible:ring-lime-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-black rounded-sm" aria-label="VeryCodedly Home">
        {/* <div className="flex items-center space-x-1"> */}
          <Image
            src="/images/favicon-main.svg"
            alt="Logo"
            className="h-12 w-20 xl:h-16 xl:w-24 object-cover hover:scale-105 active:scale-75 transition-all duration-400 brightness-115 saturate-190 contrast-105 hover:brightness-130 active::brightness-130"
            width={100}
            height={100}
            priority
            aria-label="VeryCodedly Logo and Home Link"
          />
        {/* </div> */}
      </Link>
      {/* </div> */}
      <nav className="space-x-18 text-xs xl:text-sm hidden md:flex">
        <Link aria-label="VeryCodedly Read" href="/read" className="px-2 text-white hover:text-lime-400 active:text-lime-300 transition">READ</Link>
        <Link aria-label="VeryCodedly Learn" href="/learn" className="px-2 text-white hover:text-lime-400 active:text-lime-300 transition">LEARN</Link>
        <Link aria-label="VeryCodedly Know" href="/know" className="px-2 text-white hover:text-lime-400 active:text-lime-300 transition">KNOW</Link>
        <Link aria-label="VeryCodedly Connect" href="/connect" className="px-2 text-white hover:text-lime-400 active:text-lime-300 transition">CONNECT</Link>
        {/* <p className="px-2 text-white hover:text-lime-400 transition">🚧</p> */}
      </nav>
      <div className="mr-4 flex items-center">
        <Link href="/merch" aria-label="VeryCodedly Supply"
              className="hidden md:inline-flex cursor-pointer border-2 xl:border-3 border-gray-500/100 bg-lime-400 text-black px-3.5 xl:px-4.5 py-1 xl:py-1.5 rounded-full hover:bg-white active:bg-white hover:text-black
                        active:text-black shadow-[0_3.5px_0_0_#39ff14] hover:shadow-[0_2px_0_0_#39ff14] active:shadow-[0_2px_0_0_#00ff00] active:translate-y-1.5 hover:translate-y-0.5 transition-all duration-200">
          <FontAwesomeIcon className="" icon={faCartShopping} size="sm" />
          <span className="sr-only">VeryCodedly Supply</span>
        </Link>
      </div>

      {/* Mobile menu toggle */}
      <button
        ref={buttonRef}
        onClick={() => setMenuOpen(!menuOpen)}
        className="md:hidden text-white"
        aria-haspopup="true"
        aria-label="More options"
        title="More options"
      >
        <FontAwesomeIcon icon={menuOpen ? faTimes : faEllipsisV} className="mr-2 hover:text-lime-400 active:text-lime-400" size="lg" />
      </button>

      {/* Mobile dropdown */}
      <div
        ref={menuRef}
        className={`fixed top-full left-1/2 w-[94.5%] -translate-x-1/2 flex flex-col items-center transform transition-all duration-500 ease-in-out
                bg-black backdrop-blur-lg border-3 border-zinc-700 rounded-4xl py-6.5 space-y-5.5 md:hidden  
                ${menuOpen ? "opacity-100 translate-y-0 z-[60]" : "opacity-0 -translate-y-5 pointer-events-none"}`}
        onClick={() => setMenuOpen(false)}
      >
        <Link
          href="/read"
          aria-label="VeryCodedly Read"
          className="text-white active:text-lime-400 transition"
          onClick={() => setMenuOpen(false)}
        >
          READ
        </Link>

        <Link
          href="/learn"
          aria-label="VeryCodedly Learn"
          className="text-white active:text-lime-400 transition"
          onClick={() => setMenuOpen(false)}
        >
          LEARN
        </Link>

        <Link
          aria-label="VeryCodedly Know"
          href="/know"
          className="text-white active:text-lime-400 transition"
          onClick={() => setMenuOpen(false)}
        >
          KNOW
        </Link>

        <Link
          aria-label="VeryCodedly Connect"
          href="/connect"
          className="text-white active:text-lime-400 transition"
          onClick={() => setMenuOpen(false)}
        >
          CONNECT
        </Link>

        <Link
          href="/merch"
          className="inline-flex cursor-pointer border-2 border-gray-500/100 bg-lime-400 text-black px-3.5 py-1 rounded-full hover:bg-white active:bg-white hover:text-black
                active:text-black shadow-[0_4px_0_0_#39ff14] hover:shadow-[0_2px_0_0_#39ff14] active:shadow-[0_2px_0_0_#00ff00] active:translate-y-1.5 hover:translate-y-0.5 transition-all duration-200"
          onClick={() => setMenuOpen(false)}
          aria-label="VeryCodedly Supply"
        >
          <FontAwesomeIcon icon={faCartShopping} size="sm" />
          <span className="sr-only">VeryCodedly Supply</span>
        </Link>
      </div>
    </header>
  );
}
