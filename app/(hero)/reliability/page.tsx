import React from "react";
import Body from "../../components/body";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Reliability"
}

export default function page() {
  return (
    <div>
      <Body
        imgUrl="/reliability.jpg"
        altText="Reliability"
        content="Reliability"
      ></Body>
    </div>
  );
}
