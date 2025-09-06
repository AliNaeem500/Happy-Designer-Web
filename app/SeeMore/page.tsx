import React from "react";
import Image from "next/image";
import Navbar from "../componets/Navbar";
import Stylized_Character from '../Public/Stylized_Character.png';
import Realistic_Animal from '../Public/Realistic_Animal.png';
import Disney_Style_Character from '../Public/Disney_Style_Character.jpg';
import TwoD_Character_Change_into_ThreeD_Character from '../Public/TwoD_Character_Change_into_ThreeD_Character.jpeg'
import Three_Model from '../Public/Three_Model.jpeg';
import Clown from '../Public/Clown.png';
import Fox_Stylize_Character from '../Public/Fox_Stylize_Character.jpeg';
import light_1 from '../Public/light_1.png'
import Nft from '../Public/Nft.png'
import Owl from '../Public/Owl.jpeg'
import Realistic_Styel_Character from '../Public/Realistic_Styel_Character.jpeg'
import Sculpting_Wolf from '../Public/Sculpting_Wolf.png'
import Skeleton_Ghost from '../Public/Skeleton_Ghost.jpeg'
import VR_Chat from '../Public/VR_Chat.jpeg'
import { div } from "framer-motion/client";

export default function SeeMore() {
  return (

<div className="text-white bg-gray-800">
  <Navbar/>
    <section id="projects" className="px-8 py-16 bg-gray-900">
      <h3 className="text-3xl font-bold mb-8">My Projects</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-gray-900 p-4 rounded-2xl shadow-lg hover:scale-105 transition">
          <Image src= {Stylized_Character} alt="404" width={400} height={300} className="rounded-lg"/>
          <h4 className="mt-4 font-bold text-white text-2xl text-center">Stylized Character</h4>
        </div>

        <div className="bg-gray-900 p-4 rounded-2xl shadow-lg hover:scale-105 transition">
          <Image src= {Realistic_Animal} alt="404" width={400} height={300} className="rounded-lg"/>
          <h4 className="mt-4 font-bold text-white text-2xl text-center">Realistic Animal Character</h4>
        </div>

        <div className="bg-gray-900 p-4 rounded-2xl shadow-lg hover:scale-105 transition">
          <Image src={Disney_Style_Character} alt="404" width={400} height={300} className="rounded-lg"/>
          <h4 className="mt-4 font-bold text-white text-2xl text-center">Disney Style Character</h4>
        </div>
        
         <div className="bg-gray-900 p-4 rounded-2xl shadow-lg hover:scale-105 transition">
          <Image src={Clown} alt="404" width={400} height={300} className="rounded-lg"/>
          <h4 className="mt-4 font-bold text-white text-2xl text-center">Clown</h4>
        </div>

        <div className="bg-gray-900 p-4 rounded-2xl shadow-lg hover:scale-105 transition">
          <Image src={Fox_Stylize_Character} alt="404" width={400} height={300} className="rounded-lg"/>
          <h4 className="mt-4 font-bold text-white text-2xl text-center">Fox Stylize Character</h4>
        </div>

        <div className="bg-gray-900 p-4 rounded-2xl shadow-lg hover:scale-105 transition">
          <Image src={light_1} alt="404" width={400} height={300} className="rounded-lg"/>
          <h4 className="mt-4 font-bold text-white text-2xl text-center">Light 1</h4>
        </div>

        <div className="bg-gray-900 p-4 rounded-2xl shadow-lg hover:scale-105 transition">
          <Image src={Nft} alt="404" width={400} height={300} className="rounded-lg"/>
          <h4 className="mt-4 font-bold text-white text-2xl text-center">NFT</h4>
        </div>

        <div className="bg-gray-900 p-4 rounded-2xl shadow-lg hover:scale-105 transition">
          <Image src={Owl} alt="404" width={400} height={300} className="rounded-lg"/>
          <h4 className="mt-4 font-bold text-white text-2xl text-center">Owl</h4>
        </div>

        <div className="bg-gray-900 p-4 rounded-2xl shadow-lg hover:scale-105 transition">
          <Image src={Realistic_Styel_Character} alt="404" width={400} height={300} className="rounded-lg"/>
          <h4 className="mt-4 font-bold text-white text-2xl text-center">Realistic Styel Character</h4>
        </div>

        <div className="bg-gray-900 p-4 rounded-2xl shadow-lg hover:scale-105 transition">
          <Image src={Sculpting_Wolf} alt="404" width={400} height={300} className="rounded-lg"/>
          <h4 className="mt-4 font-bold text-white text-2xl text-center">Sculpting Wolf</h4>
        </div>

        <div className="bg-gray-900 p-4 rounded-2xl shadow-lg hover:scale-105 transition">
          <Image src={Skeleton_Ghost} alt="404" width={400} height={300} className="rounded-lg"/>
          <h4 className="mt-4 font-bold text-white text-2xl text-center">Skeleton Ghost</h4>
        </div>

        <div className="bg-gray-900 p-4 rounded-2xl shadow-lg hover:scale-105 transition">
          <Image src={Three_Model} alt="404" width={400} height={300} className="rounded-lg"/>
          <h4 className="mt-4 font-bold text-white text-2xl text-center">3D Model</h4>
        </div>

        <div className="bg-gray-900 p-4 rounded-2xl shadow-lg hover:scale-105 transition">
          <Image src={TwoD_Character_Change_into_ThreeD_Character} alt="404" width={400} height={300} className="rounded-lg"/>
          <h4 className="mt-4 font-bold text-white text-2xl text-center">2D Character Change into 3D Character</h4>
        </div>

        <div className="bg-gray-900 p-4 rounded-2xl shadow-lg hover:scale-105 transition">
          <Image src={VR_Chat} alt="404" width={400} height={300} className="rounded-lg"/>
          <h4 className="mt-4 font-bold text-white text-2xl text-center">VR Chat</h4>
        </div>
    </div>
  </section>
 </div>
  )
}