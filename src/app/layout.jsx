import "./globals.css";

export const metadata = {
  title: "Struggle Is Your Success (SIYS) | Youth entrepreneurship in Calgary",
  description:
    "Free entrepreneurship, mentorship and leadership programs for BIPOC and newcomer youth ages 14 to 25 in Alberta.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
