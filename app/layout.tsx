import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ravikiran V | Cloud DevOps Engineer CV",
  description: "Career history, cloud engineering projects, skills, certification and education for Ravikiran V.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
