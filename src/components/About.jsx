import React from "react";

function About() {
  return (
    <div className="min-h-screen bg-gray-100 dark:bg-slate-900 flex items-center justify-center px-6 py-12">
      <div className="max-w-4xl bg-white dark:bg-slate-800 shadow-lg rounded-2xl p-8">
        {/* Title */}
        <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-6 text-center">
          About Us
        </h2>

        {/* Content */}
        <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
          Welcome to <span className="font-semibold">bookStore</span>! We are
          passionate about bringing knowledge closer to people through books,
          courses, and learning resources. Our mission is to provide easy access
          to a wide variety of educational content for learners of all ages.
        </p>

        <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
          This project is built with{" "}
          <span className="font-semibold">React</span>
          and <span className="font-semibold">Tailwind CSS</span> to ensure a
          fast, responsive, and modern user experience. Whether you're a
          student, professional, or just a curious mind, we’ve got something for
          you.
        </p>

        <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
          Our vision is to create a digital library that grows with the
          community, supporting learners worldwide. Thank you for visiting and
          being part of our journey!
        </p>

        {/* Team / Extra Info */}
        <div className="mt-8">
          <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-3">
            Our Values
          </h3>
          <ul className="list-disc list-inside text-gray-600 dark:text-gray-300 space-y-2">
            <li>📘 Knowledge should be accessible to everyone.</li>
            <li>🌍 Learning has no boundaries.</li>
            <li>💡 Technology makes education smarter and faster.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default About;
