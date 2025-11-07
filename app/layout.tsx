"use client";

import { Header } from "./composites/header";
import { LocaleProvider } from "./contexts/locale";
import { ToastProvider } from "./contexts/toast";
import "./globals.css";
import { useState } from "react";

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
            <Header />
            {children}
          </ToastProvider>
        </LocaleProvider>
      </body>
    </html>
  );
}
