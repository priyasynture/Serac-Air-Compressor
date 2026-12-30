import '@/styles/variables.css';
import '@/styles/global.css';
import '@/styles/animations.css';
import '@/App.css';

export const metadata = {
  title: 'SERAC Air India Pvt. Ltd. | Advanced Compressed Air Solutions',
  description:
    'SERAC Air India Pvt. Ltd. — Your trusted partner in Advanced Compressed Air Solutions. Over 26 years of expertise in Screw Air Compressors, Piston Parts, Spare Parts, and Compressor Oils.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
