import { Inter, Plus_Jakarta_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
  display: "swap",
});

export const metadata = {
  title: "Hiral Kakrecha — Frontend Developer",
  description:
    "Frontend Developer with 3.5+ years of experience building responsive, scalable web applications with React.js, Next.js, TypeScript, and Tailwind CSS.",
};

// Runs before paint to apply saved theme (defaults to dark) without flash
const themeInitScript = `
(function () {
  try {
    var stored = localStorage.getItem('portfolio-theme');
    var useDark = stored !== 'light';
    document.documentElement.classList.toggle('dark', useDark);
    document.documentElement.dataset.theme = useDark ? 'dark' : 'light';
  } catch (e) {
    document.documentElement.classList.add('dark');
    document.documentElement.dataset.theme = 'dark';
  }
})();
`;

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      data-theme="dark"
      className={`dark ${inter.variable} ${plusJakarta.variable} ${ibmPlexMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="font-sans antialiased selection:bg-accent/25 selection:text-fg">
        {children}
      </body>
    </html>
  );
}
