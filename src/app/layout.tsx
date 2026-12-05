import '../styles/globals.css';
import { Inter } from 'next/font/google';
import { Metadata } from 'next';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
  metadataBase: new URL('https://www.arvind.me'),
  title: {
    template: '%s | Arvind Kasiliya',
    default: 'Arvind Kasiliya'
  },
  description: 'My homepage on the internet',
  authors: {
    name: 'Arvind Kasiliya'
  },
  alternates: {
    canonical: '/'
  }
};

// Runs before the page paints, so a saved light or dark choice doesn't flash the system theme first
const themeScript = `try {
  const theme = localStorage.getItem('theme');
  if (theme === 'light' || theme === 'dark') document.documentElement.dataset.theme = theme;
} catch {}`;

interface Props {
  children: React.ReactNode;
}

export default function RootLayout({ children }: Props) {
  return (
    // The script above sets data-theme before React loads, which React would otherwise flag
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        {children}
        {/* {process.env.NODE_ENV === 'development' && <PaletteToggle />} */}
      </body>
    </html>
  );
}
