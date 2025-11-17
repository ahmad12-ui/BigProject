import React from "react";

export default function About() {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-6">
      <div className="max-w-3xl mx-auto text-center">
        <h1 className="text-4xl font-bold text-gray-800 mb-8"> About Us</h1>

        <div className="text-left bg-white rounded-lg shadow-sm p-8 text-gray-700 space-y-6 text-lg leading-relaxed">
          <p>
            Welcome to <strong>Our Community Hub</strong>, a simple and creative
            space built for people who love sharing their thoughts, stories, and
            moments.
          </p>

          <p>
            Our platform allows every user to create an account, post their own
            pictures, express their ideas, and connect with others—while keeping{" "}
            <strong>full control</strong> over their content.
          </p>

          <p className="bg-gray-100 p-6 rounded-lg">
            Here, your posts are truly yours. Only the original author can edit
            or delete their content. Other users can view, appreciate, and
            engage, but they cannot modify what you have created.
          </p>

          <h2 className="text-2xl font-semibold mt-10 mb-6">We Believe In</h2>

          <ul className="space-y-4 text-lg">
            <li>
              <strong>Creativity</strong> – Everyone has a story or a moment
              worth sharing.
            </li>
            <li>
              <strong>Privacy & Control</strong> – Your content stays under your
              ownership.
            </li>
            <li>
              <strong>Community</strong> – A place where people can safely
              express themselves.
            </li>
            <li>
              <strong>Expression</strong> – Whether it’s photos, thoughts, or
              memories, your space is yours.
            </li>
          </ul>

          <p className="mt-10">
            Our goal is to provide a clean, simple, and secure platform where
            users can showcase their work, discover others, and enjoy a smooth
            blogging experience without distractions.
          </p>

          <p className="text-xl font-medium text-gray-800 mt-12">
            Thank you for being part of our growing community.
            <br />
            Let’s share, inspire, and grow—one post at a time. ❤️
          </p>
        </div>
      </div>
    </div>
  );
}
