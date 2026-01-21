import React from "react";
import Image, { StaticImageData } from "next/image";

interface IProps {
  imgUrl: string;
  altText: string;
  content: string;
}

export default function Body(props: IProps) {
  return (
    <div className="relative">
      <div className="absolute h-screen w-full">
        <Image
          src={props.imgUrl}
          alt={props.altText}
          fill
          style={{ objectFit: "cover" }}
          suppressHydrationWarning
        ></Image>
        <div className="absolute bg-gradient-to-r from-gray-950 w-full h-full"></div>
      </div>
      <div className="text-white text-6xl flex justify-center pt-48 z-10 relative">{ props.content }</div>
    </div>
  );
}
