import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Built to Scale — an interactive 3D course",
  description:
    "An interactive 3D course on data centers, racks, GPU boards and server provisioning — one animated isometric diagram at a time. Built with Next.js, shadcn/ui and Three.js.",
  icons: { icon: "/favicon.svg" },
  openGraph: {
    title: "Built to Scale — an interactive 3D course",
    description:
      "Data centers, racks, GPU boards and server provisioning as orbitable 3D diagrams.",
    type: "website",
  },
};

const bootTheme = `try{var t=localStorage.getItem('bts:theme');if(t==='dark')document.documentElement.dataset.theme='dark';}catch(e){}`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootTheme }} />
      </head>
      <body>{children}</body>
    </html>
  );
}