/*
 * @Author: 宁笑永
 * @Email: ningxiaoyong@inspur.com
 * @Date: 2026-01-20 17:28:38
 * @LastEditors: 宁笑永
 * @LastEditTime: 2026-01-20 17:30:01
 * @Description: 文件描述
 */

import Header from "../components/header";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <Header></Header>
      {children}
    </>
  );
}
