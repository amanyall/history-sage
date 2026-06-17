import "./globals.css";

export const metadata = {
  title: "History Genius",
  description: "A modern learning workspace for historical thinking.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full bg-white text-slate-800 antialiased">{children}</body>
    </html>
  );
}
