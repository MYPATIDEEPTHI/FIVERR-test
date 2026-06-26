"use client";

import React from "react";

const FiverrSuccess = () => {
  return (
    <section className="w-full bg-white py-10">
      <div className="mx-auto max-w-[1400px] px-6">
        <div className="mb-10 space-y-4">
          <h2 className="text-4xl font-normal text-[#404145]">
            What success on RealEstate Club looks like
          </h2>
          <p className="text-lg text-[#62646a]">
            Vontelle Eyewear turns to RealEstate Club freelancers to bring their vision to life.
          </p>
        </div>

        <div className="relative overflow-hidden rounded-[24px] shadow-lg">
          <video
            controls
            className="aspect-video h-auto w-full object-cover"
            poster="/videoframe_3744.png"
          >
            <source src="/Vontelle Cutdown- Breakthrough V5.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
      </div>
    </section>
  );
};

export default FiverrSuccess;
