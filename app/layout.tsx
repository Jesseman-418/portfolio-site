import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Jesseman Devamirtham N. | Applied AI & Machine Learning Engineer",
  description: "Explore Jesseman's machine learning projects in retrieval-augmented generation, model evaluation, reinforcement learning and predictive maintenance. Based in Chennai, India.",
  icons: { icon: "/portfolio/media/crest-favicon.png" },
  metadataBase: new URL("https://jesseman-dev.vercel.app"),
};
export default function RootLayout({ children }: Readonly<{children: React.ReactNode}>) {
  return <html lang="en"><body style={{ margin: 0 }}>{children}</body></html>;
}
