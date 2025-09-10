import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "To Do",
  description: "To Do Detail",
};

export default function TodoDetailLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
          {children}
      </body>
    </html>
  );
}
