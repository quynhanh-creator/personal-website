import './globals.css';

export const metadata = {
  title: 'Quynh Anh',
  description: 'Quynh Anh — building things, writing what I learn, connecting with people.',
};

export const viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover' };

export default function RootLayout({ children }) {
  return (
    <html lang="vi">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Manrope:wght@600;700;800&family=Playfair+Display:ital,wght@1,600;1,700&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
