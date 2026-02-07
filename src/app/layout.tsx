import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from 'react-hot-toast'; // 导入 Toast 容器

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// 设置网站标题
export const metadata: Metadata = {
  title: "正万华工程云服务",
  description: "专业工程造价、钢结构、电力及体育馆工程在线服务平台",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
        {/* 全局 Toast 提示容器 */}
        <Toaster position="top-center" reverseOrder={false} />
      </body>
    </html>
  );
}