"use client";
import React from "react";

export default function Contact () {
  return (
    <section id="contact" className="px-8 py-16 text-center">
      <h3 className="text-3xl font-bold mb-6">Let’s Work Together <br />
      Order Now</h3>
      <p className="text-gray-400 mb-6">Interested in collaborating? Get in touch!</p>
      <a
        href="https://mail.google.com/mail/?view=cm&fs=1&to=happydesigner26@gmail.com"
        target="_blank"
        rel="noopener noreferrer"
        className="bg-purple-600 px-6 py-3 mr-5 rounded-2xl text-lg font-semibold hover:bg-purple-500 transition"
      >
        Contact Me
      </a>

       <a
        href="https://www.instagram.com/happy.wani.5"
        target="_blank"
        rel="noopener noreferrer"
        className="bg-blue-600 px-6 py-3 rounded-2xl text-lg font-semibold hover:bg-blue-500 transition text-white"
      >
        Check My Portfolio
      </a>
    </section>
  );
};

