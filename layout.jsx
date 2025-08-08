
import './globals.css';

export const metadata = {
  title: 'Heyday Dashboard',
  description: 'Field Service UI for Heyday Cleaning Services',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
