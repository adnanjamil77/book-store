import React from "react";

function Contact() {
  return (
    <div className="mt-15 max-w-screen-2xl container mx-auto md:px-20 px-4">
      <div className="flex justify-center items-center min-h-screen bg-gray-100 px-6">
        <div className="w-full max-w-lg bg-white shadow-lg rounded-2xl p-8">
          {/* Title */}
          <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
            Contact Us
          </h2>

          {/* Contact Form */}
          <form className="space-y-5">
            {/* Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Name
              </label>
              <input
                type="text"
                placeholder="Enter your name"
                className="mt-1 w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Email
              </label>
              <input
                type="email"
                placeholder="Enter your email"
                className="mt-1 w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>

            {/* Message */}
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Message
              </label>
              <textarea
                rows="4"
                placeholder="Write your message..."
                className="mt-1 w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none resize-none"
              ></textarea>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-blue-600 text-white font-medium py-2 rounded-lg hover:bg-blue-700 transition duration-200"
            >
              Send Message
            </button>
          </form>

          {/* Extra Info */}
          <div className="mt-6 text-center text-sm text-gray-500">
            <p>Email: Help@example.com</p>
            <p>Phone: +123 456 789</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
