/*
 * @Author: 宁笑永
 * @Email: ningxiaoyong@inspur.com
 * @Date: 2026-01-20 09:52:15
 * @LastEditors: 宁笑永
 * @LastEditTime: 2026-01-20 17:46:40
 * @Description: 文件描述
 */
import React from "react";
import Body from "../../components/body";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Scale"
}

export default function page() {
  return (
    <div>
      <Body imgUrl="/scale.jpg" altText="Scale" content="Scale"></Body>
    </div>
  );
}
