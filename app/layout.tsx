import "./globals.css";

export const metadata = {
  title: "Student Task Manager",
  description: "Mini Full Stack Application using Next.js"
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}