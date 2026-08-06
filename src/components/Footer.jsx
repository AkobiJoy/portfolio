"use client";
import { useState } from "react";

export default function Footer() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText("joyeugene3@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <footer className="bg-black dark:bg-gray-950 text-white py-6">
      <div className="container mx-auto px-4 flex flex-col gap-4 md:flex-row justify-between items-center">

        <div className="flex items-center gap-4">
          <img
            src="/about.png"
            alt="Logo"
            className="w-12 h-12 shadow shadow-red-700 rounded-full"
          />
          <div>
            <p className="text-sm md:text-base">
              &copy; {new Date().getFullYear()} Joy Akobi Chinonyerem.
            </p>
            <p className="text-xs text-gray-400">
              Based in Port Harcourt · Open to remote, full-time & hybrid opportunities
            </p>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center space-y-2 md:space-y-0 md:space-x-6 text-sm">
          <a
            href="https://github.com/AkobiJoy"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="hover:text-orange-400 transition-all duration-300 ease-in-out"
          >
            GitHub
          </a>

          <span
            onClick={handleCopy}
            className="cursor-pointer relative hover:text-orange-400 transition-all duration-300 ease-in-out"
            title="Click to copy email"
          >
            Email
            {copied && (
              <span className="absolute top-[-2rem] left-0 text-xs bg-orange-500 text-white px-2 py-1 rounded shadow">
                Copied!
              </span>
            )}
          </span>

          <a
            href="https://wa.me/23489020068522"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            className="hover:text-orange-400 transition-all duration-300 ease-in-out"
          >
            WhatsApp
          </a>

        </div>
      </div>

      <div className="mt-4 text-center text-xs text-gray-500">
        Built with ❤️ using Next.js, TailwindCSS, Framer Motion & AOS Animation · Hosted on Netlify
      </div>
    </footer>
  );
}


