"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  const isHome = pathname === "/";

  return (
    <header className="fixed top-0 left-0 w-full flex justify-between items-center px-8 py-4 border-b border-gray-800 bg-black/40 backdrop-blur-md z-50">
      <h1 className="text-2xl font-bold">Happy Designer</h1>
      <nav className="space-x-6">
        {isHome ? (
          <>
            <a href="#projects" className="hover:text-purple-400 active:text-purple-500">Projects</a>
            <a href="#about" className="hover:text-purple-400 active:text-purple-500">About</a>
            <a href="#contact" className="hover:text-purple-400 active:text-purple-500">Contact</a>
          </>
        ) : (

          <>
            <Link href="/#projects" className="hover:text-purple-400 active:text-purple-500">Projects</Link>
            <Link href="/#about" className="hover:text-purple-400 active:text-purple-500">About</Link>
            <Link href="/#contact" className="hover:text-purple-400 active:text-purple-500">Contact</Link>
          </>
        )}
      </nav>
    </header>
  );
}