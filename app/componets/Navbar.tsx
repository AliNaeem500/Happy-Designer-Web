"use client";
import React from "react";

export default function Navbar() {
  return (
    <header className="flex justify-between items-center px-8 py-4 border-b border-gray-800">
      <h1 className="text-2xl font-bold">Happy Designer</h1>
      <nav className="space-x-6">
        <a href="#projects" className="hover:text-purple-400">Projects</a>
        <a href="#about" className="hover:text-purple-400">About</a>
        <a href="#contact" className="hover:text-purple-400">Contact</a>
      </nav>
    </header>
  );
};