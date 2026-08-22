// import type { Metadata } from "next";
// import { Fraunces, Manrope, JetBrains_Mono } from "next/font/google";
// import "./globals.css";
// import PublicShell from "@/components/PublicShell";

// const fraunces = Fraunces({
//   subsets: ["latin"],
//   variable: "--font-fraunces",
//   weight: ["500", "600", "700", "900"],
// });
// const manrope = Manrope({
//   subsets: ["latin"],
//   variable: "--font-manrope",
//   weight: ["400", "500", "600", "700", "800"],
// });
// const jetbrains = JetBrains_Mono({
//   subsets: ["latin"],
//   variable: "--font-jetbrains",
//   weight: ["400", "500", "600", "700"],
// });

// export const metadata: Metadata = {
//   title: "Syd Braids | Makurdi",
//   description:
//     "Extensions selected for the styles Syd creates — shop, portfolio, and bookings for Syd Braids in Makurdi.",
// };

// export default function RootLayout({ children }: { children: React.ReactNode }) {
//   return (
//     <html lang="en">
//       <body
//         className={`${fraunces.variable} ${manrope.variable} ${jetbrains.variable} font-body bg-canvas text-ink antialiased min-h-screen flex flex-col`}
//       >
//         <PublicShell>
//         <main className="flex-1 pb-20 md:pb-0">{children}</main>
//         <div className="md:hidden">
//           </PublicShell>
//         </div>
//       </body>
//     </html>
//   );
// }


import type { Metadata } from "next";
import {
  Fraunces,
  Manrope,
  JetBrains_Mono,
} from "next/font/google";

import "./globals.css";

import PublicShell from "@/components/PublicShell";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  weight: ["500", "600", "700", "900"],
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  weight: ["400", "500", "600", "700", "800"],
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Syd Braids | Makurdi",
  description:
    "Extensions selected for the styles Syd creates — shop, portfolio, and bookings for Syd Braids in Makurdi.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${fraunces.variable} ${manrope.variable} ${jetbrains.variable} font-body bg-canvas text-ink antialiased min-h-screen`}
      >
        <PublicShell>
          <main className="min-h-screen">
            {children}
          </main>
        </PublicShell>
      </body>
    </html>
  );
}