import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Painel Administrativo | Silva Software",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
