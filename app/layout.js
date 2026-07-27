import "./globals.css";

export const metadata = {
  title: "Iota Energy | Brighter power, made personal.",
  description: "Iota designs and installs beautiful, high-performance solar energy systems for homes.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
