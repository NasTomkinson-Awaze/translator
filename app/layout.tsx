"use client";

import { Header } from "./composites/header";
import { LocaleProvider } from "./contexts/locale";
import { ToastProvider } from "./contexts/toast";
import "./globals.css";
import Config from "./config.json";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`antialiased`}>
        <LocaleProvider>
          <ToastProvider>
            <Header config={Config} />
            {children}
          </ToastProvider>
        </LocaleProvider>
      </body>
    </html>
  );
}
