
import React from "react";

const ContactForm2 = () => {
  return (
    // Outer container: 120vh (as in your code), black background
    <section className="relative w-full h-[120vh] bg-black overflow-visible">
      {/* Inner white panel:
          - 150vh tall
          - 90vw wide
          - Positioned with top:-50vh so it overlaps 50vh ABOVE this section
      */}
      <div
        className="
          absolute
          left-1/2 -translate-x-1/2
          top-[-50vh]
          w-[90vw] h-[150vh]
          bg-white
          z-30
        "
      >
        {/* Optional header bar / breadcrumb area */}
        <div className="w-full border-b border-black/10 bg-white/80 backdrop-blur-sm">
          <div className="mx-auto max-w-[1100px] px-6 py-4">
            <h2 className="text-xl font-semibold text-gray-900">Contact</h2>
            <p className="text-xs text-gray-600">We’d love to hear from you.</p>
          </div>
        </div>

        {/* Contact Form */}
        <div className="mx-auto max-w-[1100px] px-6 md:px-8 py-8 md:py-12">
          <form
            onSubmit={(e) => e.preventDefault()}
            className="
              grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8
              text-gray-900
            "
          >
            {/* Name */}
            <div className="flex flex-col">
              <label className="text-sm font-semibold tracking-wide mb-2">
                Name
              </label>
              <input
                type="text"
                placeholder="Your full name"
                className="
                  border border-gray-300 focus:border-black
                  rounded-none
                  px-4 py-3
                  outline-none
                "
              />
            </div>

            {/* Email */}
            <div className="flex flex-col">
              <label className="text-sm font-semibold tracking-wide mb-2">
                Email
              </label>
              <input
                type="email"
                placeholder="you@example.com"
                className="
                  border border-gray-300 focus:border-black
                  rounded-none
                  px-4 py-3
                  outline-none
                "
              />
            </div>

            {/* Subject (full width) */}
            <div className="flex flex-col md:col-span-2">
              <label className="text-sm font-semibold tracking-wide mb-2">
                Subject
              </label>
              <input
                type="text"
                placeholder="What do you want to talk about?"
                className="
                  border border-gray-300 focus:border-black
                  rounded-none
                  px-4 py-3
                  outline-none
                "
              />
            </div>

            {/* Message (full width) */}
            <div className="flex flex-col md:col-span-2">
              <label className="text-sm font-semibold tracking-wide mb-2">
                Message
              </label>
              <textarea
                rows={6}
                placeholder="Write your message…"
                className="
                  border border-gray-300 focus:border-black
                  rounded-none
                  px-4 py-3
                  outline-none
                  resize-y
                "
              />
            </div>

            {/* Actions */}
            <div className="md:col-span-2 flex items-center gap-4">
              <button
                type="submit"
                className="
                  px-6 py-3
                  bg-black text-white
                  text-xs tracking-widest
                  shadow-md
                  rounded-none
                  active:scale-[0.98]
                "
              >
                SEND MESSAGE
              </button>

              <span className="text-xs text-gray-500">
                We respond within 1–2 business days.
              </span>
            </div>
          </form>
        </div>

        {/* ==== Bottom-right circle (size 150, gray-100) with centered arrow ==== */}
        <div
          className="
            absolute
            bottom-6 right-6
            w-[150px] h-[150px]
            rounded-full
            bg-gray-100
            flex items-center justify-center
          "
        >
          {/* Inline SVG arrow icon */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            className="w-5 h-5 text-black"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            {/* Right arrow: a line with an arrowhead */}
            <path d="M3 12h18" />
            <path d="M15 5l7 7-7 7" />
          </svg>
        </div>

        {/*
          If you prefer exact 18px inset instead of bottom-6/right-6,
          replace the class above with inline styles:
          style={{ bottom: 18, right: 18 }}
        */}
      </div>
    </section>
  );
};

export default ContactForm2;
