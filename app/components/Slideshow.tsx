"use client";

import Image from "next/image";
import { Slide } from "react-slideshow-image";
const slideImages = [
  "/roblox.png",
  "/lads.png",
  "/roblox.png", // Add more images as needed
];

export default function Slideshow() {
  return (
    <div className="w-full h-full">
      <Slide easing="ease">
        {slideImages.map((slide, index) => (
          <div key={index} className="relative w-full">
            <Image
              src={slide}
              alt={`Slide ${index + 1}`}
              fill
              className="object-cover"
            />
          </div>
        ))}
      </Slide>
    </div>
  );
}
