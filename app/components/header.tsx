"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

const linkData = [
    {
      name: "Performance",
      path: "/performance",
    },
    {
      name: "Reliability",
      path: "/reliability",
    },
    {
      name: "Scale",
      path: "/scale",
    },
  ];

export default function Header() {

  const pathName = usePathname();
//   const route = ["/", "/performance", "/reliability", "/scale"]

//    if(!route.includes(pathName)) return null;

  return (
    <div className=" absolute w-full z-11">
      <div className="flex justify-between container mx-auto text-white p-8 items-center">
        <Link href="/" className=" font-bold text-3xl">
          Home
        </Link>
        <div className="space-x-4 text-xl">
          {linkData.map((link) => (
            <Link
              href={link.path}
              key={link.name}
              className={pathName === link.path ? "text-purple-500" : ""}
            >
              {link.name}
            </Link>
          ))}
          {/* <Link href="/performance">Performance</Link>
      <Link href="/reliability">Reliability</Link>
      <Link href="/scale">Scale</Link> */}
        </div>
      </div>
    </div>
  );
}
