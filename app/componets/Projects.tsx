"use client";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import Stylized_Character from '../Public/Stylized_Character.png';
import Realistic_Animal from '../Public/Realistic_Animal.png';
import Disney_Style_Character from '../Public/Disney_Style_Character.jpg';

export default function Projects() {
  return (
    <section id="projects" className="px-8 py-16 relative pt-100">
      <h3 className="text-3xl font-bold mb-8">My Projects</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-gray-900 p-4 rounded-2xl shadow-lg hover:scale-105 active:text-purple-500 transition-transform duration-200 active:scale-95">
          <Image src= {Stylized_Character} alt="404" width={400} height={300} className="rounded-lg"/>
          <h4 className="mt-4 font-semibold">Stylized_Character</h4>
        </div>

        <div className="bg-gray-900 p-4 rounded-2xl shadow-lg hover:scale-105 active:text-purple-500 transition-transform duration-200 active:scale-95">
          <Image src= {Realistic_Animal} alt="404" width={400} height={300} className="rounded-lg"/>
          <h4 className="mt-4 font-semibold">Realistic_Animal_Character</h4>
        </div>

        <div className="bg-gray-900 p-4 rounded-2xl shadow-lg hover:scale-105 active:text-purple-500 transition-transform duration-200 active:scale-95">
          <Image src={Disney_Style_Character} alt="404" width={400} height={300} className="rounded-lg"/>
          <h4 className="mt-4 font-semibold">Disney_Style_Character</h4>
        </div>
    </div>

<div className="flex justify-center pt-7 px-3- py-2">  
  <li
    className="bg-yellow-600 px-6 py-4 rounded-2xl text-lg font-semibold text-center hover:bg-blue-500 flex justify-center items-center text-white hover:scale-105 active:text-purple-500 transition-transform duration-200 active:scale-95"
  > <Link href="/SeeMore">See More</Link>

</li>
</div>
    </section>
  );
};