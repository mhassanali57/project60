// app/page.tsx
"use client";

import React from "react";

const HomePage = () => {
  return (
    <main className="min-h-screen flex flex-col">
      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center px-6 py-32 bg-gradient-to-b from-gray-100 to-white">
        <h1 className="text-5xl font-extrabold mb-6">
          Hassan Builds Smarter Websites
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mb-8">
          A clean and minimal design template built with Next.js 15 & TailwindCSS.
          Perfect for startups and SaaS landing pages.
        </p>
        <div className="space-x-4">
          <button className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
            Get Started
          </button>
          <button className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-100 transition">
            Learn More
          </button>
        </div>
      </section>

      {/* Services Section */}
      <section className="px-8 py-24 bg-white">
        <h2 className="text-3xl font-bold text-center mb-12">Our Services</h2>
        <div className="grid md:grid-cols-3 gap-10">
          {[
            { title: "Web Design", desc: "Modern and responsive designs." },
            { title: "Development", desc: "Clean code with Next.js." },
            { title: "SEO", desc: "Rank higher on search engines." },
          ].map((service, i) => (
            <div
              key={i}
              className="p-6 border rounded-2xl shadow-sm hover:shadow-md transition text-center"
            >
              <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
              <p className="text-gray-600">{service.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="px-8 py-24 bg-gray-50">
        <h2 className="text-3xl font-bold text-center mb-12">What People Say</h2>
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
          {[
            {
              name: "Sarah",
              feedback:
                "Hassan’s template is so clean and easy to use. My startup website was ready in days!",
            },
            {
              name: "David",
              feedback:
                "I love how minimal and modern Hassan’s design looks. Perfect for my portfolio.",
            },
          ].map((t, i) => (
            <div
              key={i}
              className="p-6 bg-white border rounded-2xl shadow-sm hover:shadow-md transition"
            >
              <p className="text-gray-700 mb-4">“{t.feedback}”</p>
              <h4 className="font-semibold text-gray-900">- {t.name}</h4>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="px-8 py-10 bg-gray-900 text-gray-300 text-center">
        <p>&copy; {new Date().getFullYear()} Hassan. All rights reserved.</p>
      </footer>
    </main>
  );
};

export default HomePage;
