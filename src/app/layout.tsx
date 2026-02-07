import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Sidebar } from "@/components/Sidebar";
import { ArtifactContainer } from "@/components/artifacts/ArtifactContainer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "OpenWaves - AI POC Builder",
  description: "Extensible React-based Shadcn UI for AI POCs",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="flex h-screen overflow-hidden bg-background">
          <Sidebar />
          <main className="flex-1 overflow-y-auto">
            {children}
          </main>
          <ArtifactContainer />
        </div>
      </body>
    </html>
  );
}