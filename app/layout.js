import './globals.css';

export const metadata = {
  title: 'Quynh Anh',
  description: 'Quynh Anh — building things, writing what I learn, connecting with people.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
