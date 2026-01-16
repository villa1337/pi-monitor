import './globals.css';

export const metadata = {
  title: 'Pi Monitor',
  description: 'Raspberry Pi System Monitor',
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
