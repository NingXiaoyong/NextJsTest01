import React from "react";
import Body from '../../components/body'
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Performance"
}

export default function page() {
  return (
    <div>
      <Body
        imgUrl="/performance.jpg"
        altText="Performance"
        content="Performance"
      ></Body>
    </div>
  );
}
