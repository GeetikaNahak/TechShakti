// IntroPage.jsx
import React from "react";

const IntroPage = () => {
  return (
    <div className="h-screen w-screen bg-gradient-to-br from-blue-400 to-teal-400 flex flex-col items-center justify-center text-center px-4">
      {/* Title */}
      <h1 className="text-5xl font-bold text-white mb-4">
        Consumer Protection AI Assistant
      </h1>

      {/* Subtitle */}
      <p className="text-xl text-white mb-8">
        Empowering Consumers. Simplifying Justice.
      </p>

      {/* Illustration placeholder */}
      <div className="w-64 h-64 bg-white/20 rounded-xl flex items-center justify-center mb-8">
        <span className="text-white/70">
            <img src="https://i0.wp.com/yubanet.com/wp-content/uploads/2021/07/consumer-complaint.jpg?fit=1200%2C900&ssl=1" alt="" />
        </span>
      </div>

      {/* Call-to-Action */}
      <p className="text-lg text-white max-w-xl">
        Millions of consumers face unfair treatment every year. Our AI helps you know your rights,
        file complaints, and track resolutions — all in one place.
      </p>
    </div>
  );
};

export default IntroPage;
