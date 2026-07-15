import React from "react";

function Banner() {
  return (
    <>
      <div className="max-w-screen-2xl container mx-auto md:px-20 px-4 flex flex-col md:flex-row items-center justify-between">
        
        {/* Left Section */}
        <div className="w-full md:w-1/2 mt-28 md:mt-32 space-y-10">
          <div className="space-y-6">
            <h1 className="text-4xl font-bold leading-snug">
              Hello, explorer!{" "}
              <span className="text-pink-500">Ready to learn something brilliant today ?</span>
            </h1>

            <p className="text-lg text-gray-600">
              Lorem ipsum dolor sit amet consectetur, adipisicing elit. Delectus
              at cum dicta. Unde dicta velit sunt quasi quisquam aliquam, id
              cumque voluptatem esse blanditiis ex, voluptas veniam perferendis,
              quidem magni.
            </p>

            {/* Email Input */}
            <label className="input input-bordered flex items-center gap-2 max-w-md">
              <svg
                className="h-[1.2em] opacity-50"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
              >
                <g
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  strokeWidth="2.5"
                  fill="none"
                  stroke="currentColor"
                >
                  <rect width="20" height="16" x="2" y="4" rx="2"></rect>
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
                </g>
              </svg>
              <input
                type="email"
                placeholder="mail@site.com"
                required
                className="grow"
              />
            </label>
          </div>

          {/* Button slightly moved up */}
          <button className="btn btn-secondary mt-4 -mb-2">
            Get Started
          </button>
        </div>

        {/* Right Section - Image slightly lower */}
        <div className="w-full md:w-1/2 flex justify-center mt-12 md:mt-20">
          <img
            src="/Banner.jpg"
            alt="Banner"
            className="w-95 h-95 rounded-lg shadow-md mt-15"
          />
        </div>
      </div>
    </>
  );
}

export default Banner;
