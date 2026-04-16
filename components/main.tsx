"use client";

import React, { useState } from 'react';

const MainContent = () => {
  const [showMoreProjects, setShowMoreProjects] = useState(false);

  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden">
      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover z-0"
        style={{
          filter: 'brightness(0.4) contrast(1.2) saturate(1.3)',
          transform: 'scale(1.1)',
        }}
      >
        <source src="/background-video.mp4" type="video/mp4" />
        <source src="./background-video.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Overlay to ensure text readability */}
      <div className="absolute inset-0 bg-black/60 z-10"></div>

      {/* Main Content Area */}
      <main className="relative z-20 text-white max-w-6xl px-8 py-12 text-center flex flex-col items-center justify-center min-h-screen">
        {/* About Section */}
        <section className="animate-in fade-in duration-1000 slide-in-from-bottom-8 mb-16">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-10 tracking-tight bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent animate-pulse-custom font-montserrat" style={{ textShadow: '0 0 30px rgba(147, 51, 234, 0.5)' }}>
            About Us
          </h1>

          <div className="space-y-8 text-lg md:text-2xl leading-relaxed text-zinc-200 max-w-4xl">
            <p className="text-center">
              We are a modern digital solutions team focused on building smart, scalable, and affordable web applications. By leveraging the power of AI and latest technologies, we create customized solutions tailored to each client's business needs.
            </p>

            <p className="border-t border-zinc-700/50 pt-8 text-center">
              Our goal is to deliver high-quality digital products that improve efficiency, enhance user experience, and help businesses grow in the digital world. We believe in innovation, performance, and cost-effective development without compromising quality.
            </p>
          </div>
        </section>

        {/* Services Section */}
        <section className="animate-in fade-in duration-1000 slide-in-from-bottom-8 mt-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-8 tracking-tight bg-gradient-to-r from-green-400 to-blue-500 bg-clip-text text-transparent font-montserrat">
            Our Services
          </h2>

          <div className="max-w-4xl mx-auto">
            <p className="text-lg md:text-xl text-zinc-300 leading-relaxed mb-12 text-center">
              We specialize in creating modern web applications and static websites using advanced technologies and AI-powered solutions. Our services are designed to be affordable, customizable, and scalable for all types of businesses.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20 hover:bg-white/15 transition-all duration-300 transform hover:scale-105 animate-left">
                <div className="text-4xl mb-4">🚀</div>
                <h3 className="text-xl font-semibold mb-4 text-white font-poppins">Web Applications</h3>
                <p className="text-zinc-300">
                  Custom web applications with modern frameworks, real-time features, and AI integration.
                </p>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20 hover:bg-white/15 transition-all duration-300 transform hover:scale-105 animate-in">
                <div className="text-4xl mb-4">🎨</div>
                <h3 className="text-xl font-semibold mb-4 text-white font-poppins">Static Websites</h3>
                <p className="text-zinc-300">
                  Professional, responsive websites that showcase your brand and services effectively.
                </p>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20 hover:bg-white/15 transition-all duration-300 transform hover:scale-105 animate-right">
                <div className="text-4xl mb-4">🤖</div>
                <h3 className="text-xl font-semibold mb-4 text-white font-poppins">AI Solutions</h3>
                <p className="text-zinc-300">
                  Intelligent features and automation to enhance user experience and business efficiency.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section className="animate-in fade-in duration-1000 slide-in-from-bottom-8 mt-20">
          <h2 className="text-3xl md:text-5xl font-bold mb-8 tracking-tight bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent font-montserrat">
            Our Projects
          </h2>

          {/* Web Applications */}
          <div className="mb-12">
            <h3 className="text-2xl md:text-3xl font-semibold mb-8 text-white font-poppins text-center">Web Applications</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white/10 backdrop-blur-sm rounded-lg overflow-hidden border border-white/20 hover:bg-white/15 transition-all duration-300 transform hover:scale-105">
                <div className="h-48 bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                  <span className="text-6xl">📍</span>
                </div>
                <div className="p-6">
                  <h4 className="text-xl font-semibold mb-3 text-white font-poppins">Field Track</h4>
                  <p className="text-zinc-300 mb-4">
                    A smart tracking system designed to manage and monitor field operations efficiently in real-time.
                  </p>
                  <div className="text-sm text-zinc-400">
                    <p><strong>Tech:</strong> React, Node.js, GPS API</p>
                    <p><strong>Type:</strong> Web Application</p>
                  </div>
                </div>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-lg overflow-hidden border border-white/20 hover:bg-white/15 transition-all duration-300 transform hover:scale-105">
                <div className="h-48 bg-gradient-to-br from-green-500 to-teal-600 flex items-center justify-center">
                  <span className="text-6xl">📞</span>
                </div>
                <div className="p-6">
                  <h4 className="text-xl font-semibold mb-3 text-white font-poppins">Call Track</h4>
                  <p className="text-zinc-300 mb-4">
                    A call management system that helps track, organize, and analyze customer interactions for better communication.
                  </p>
                  <div className="text-sm text-zinc-400">
                    <p><strong>Tech:</strong> React, Firebase, Twilio</p>
                    <p><strong>Type:</strong> Web Application</p>
                  </div>
                </div>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-lg overflow-hidden border border-white/20 hover:bg-white/15 transition-all duration-300 transform hover:scale-105">
                <div className="h-48 bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center">
                  <span className="text-6xl">🏭</span>
                </div>
                <div className="p-6">
                  <h4 className="text-xl font-semibold mb-3 text-white font-poppins">FabTrack</h4>
                  <p className="text-zinc-300 mb-4">
                    A production tracking solution for managing fabrication processes and improving workflow visibility.
                  </p>
                  <div className="text-sm text-zinc-400">
                    <p><strong>Tech:</strong> Next.js, MongoDB, IoT</p>
                    <p><strong>Type:</strong> Web Application</p>
                  </div>
                </div>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-lg overflow-hidden border border-white/20 hover:bg-white/15 transition-all duration-300 transform hover:scale-105">
                <div className="h-48 bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center">
                  <span className="text-6xl">👔</span>
                </div>
                <div className="p-6">
                  <h4 className="text-xl font-semibold mb-3 text-white font-poppins">Tailor Net</h4>
                  <p className="text-zinc-300 mb-4">
                    A digital platform for tailoring businesses to manage orders, customers, and delivery tracking.
                  </p>
                  <div className="text-sm text-zinc-400">
                    <p><strong>Tech:</strong> React, PostgreSQL, Stripe</p>
                    <p><strong>Type:</strong> Web Application</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Static Websites */}
          <div className="mb-12">
            <h3 className="text-2xl md:text-3xl font-semibold mb-8 text-white font-poppins text-center">Static Websites</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white/10 backdrop-blur-sm rounded-lg overflow-hidden border border-white/20 hover:bg-white/15 transition-all duration-300 transform hover:scale-105">
                <div className="h-32 bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center">
                  <span className="text-4xl">💡</span>
                </div>
                <div className="p-4">
                  <h4 className="text-lg font-semibold mb-2 text-white font-poppins">E to Solve</h4>
                  <p className="text-zinc-400 text-sm">
                    Professional business website for services showcase.
                  </p>
                </div>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-lg overflow-hidden border border-white/20 hover:bg-white/15 transition-all duration-300 transform hover:scale-105">
                <div className="h-32 bg-gradient-to-br from-pink-500 to-rose-600 flex items-center justify-center">
                  <span className="text-4xl">🎨</span>
                </div>
                <div className="p-4">
                  <h4 className="text-lg font-semibold mb-2 text-white font-poppins">Swetha Creations</h4>
                  <p className="text-zinc-400 text-sm">
                    Creative portfolio for design works.
                  </p>
                </div>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-lg overflow-hidden border border-white/20 hover:bg-white/15 transition-all duration-300 transform hover:scale-105">
                <div className="h-32 bg-gradient-to-br from-yellow-500 to-orange-600 flex items-center justify-center">
                  <span className="text-4xl">🚛</span>
                </div>
                <div className="p-4">
                  <h4 className="text-lg font-semibold mb-2 text-white font-poppins">Crown Cargo</h4>
                  <p className="text-zinc-400 text-sm">
                    Logistics website for company services.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {showMoreProjects && (
            <div className="mt-8 text-center">
              <p className="text-zinc-300 mb-4">More projects coming soon...</p>
            </div>
          )}

          <div className="mt-8 text-center">
            <button
              onClick={() => setShowMoreProjects(!showMoreProjects)}
              className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white font-semibold py-3 px-8 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl font-poppins"
            >
              {showMoreProjects ? 'Show Less' : 'View More Projects'}
            </button>
          </div>
        </section>
      </main>

      <style jsx global>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideInLeft {
          from { opacity: 0; transform: translateX(-50px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes slideInRight {
          from { opacity: 0; transform: translateX(50px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }
        .animate-in {
          animation: fadeIn 1s ease-out forwards;
        }
        .animate-left {
          animation: slideInLeft 1s ease-out forwards;
        }
        .animate-right {
          animation: slideInRight 1s ease-out forwards;
        }
        .animate-pulse-custom {
          animation: pulse 2s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default MainContent;