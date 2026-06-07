import "./globals.css";

export const metadata = {
  title: "CGPA Calculator",
  description: "CGPA Calculator & Academic Tracker",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}