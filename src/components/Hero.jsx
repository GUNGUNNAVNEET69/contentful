import React from 'react';
import hero from '../assets/hero.svg';

const Hero = () => {
  return (
    <section className="bg-gradient-to-r from-indigo-600 via-purple-700 to-pink-600 min-h-screen flex items-center justify-center px-6">
      {/* Max width container with horizontal padding */}
      <div className="max-w-7xl w-full flex flex-col md:flex-row items-center gap-12">
        
        {/* Text block */}
        <div className="md:w-1/2 max-w-xl text-white text-center md:text-left">
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight mb-6">
            Empower Your Future with Cutting-Edge Tech
          </h1>
          <p className="text-lg md:text-xl leading-relaxed opacity-90">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatum obcaecati quod velit aperiam possimus, voluptates beatae ratione illo. Deserunt dignissimos exercitationem vitae. Repellat labore aut quas, quia necessitatibus, magnam sit omnis beatae tenetur fugiat sint.
          </p>
          <button className="mt-8 bg-white text-indigo-700 font-semibold rounded-lg px-8 py-3 hover:bg-gray-100 transition">
            Get Started
          </button>
        </div>

        {/* Image block */}
        <div className="md:w-1/2 flex justify-center max-w-lg w-full">
          <img src={hero} alt="woman" className="w-full rounded-lg shadow-lg" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
