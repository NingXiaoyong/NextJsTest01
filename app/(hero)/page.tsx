/*
 * @Author: 宁笑永
 * @Email: ningxiaoyong@inspur.com
 * @Date: 2026-01-17 14:09:15
 * @LastEditors: 宁笑永
 * @LastEditTime: 2026-01-20 17:31:36
 * @Description: 文件描述
 */
import Body from '../components/body'
import homePic from '@/assets/home.jpg'
import { Metadata } from 'next';

export const metadata:Metadata = {
  title: "Home"
}

export default function Home() {
  return (
    <div>
      <Body imgUrl="/home.jpg" altText="Home" content="Professional Cloud Hosting"></Body>
    </div>
  );
}
