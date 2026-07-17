import './globals.css';
import ThemeWrapper from '@/components/ThemeWrapper';

export const metadata = {
  title: "Sunethri Ayurveda | Treatment & Research Center",
  description: "Traditional Ayurvedic therapies backed by modern scientific clinical research.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <ThemeWrapper>
          {children}
        </ThemeWrapper>
      </body>
    </html>
  );
}
