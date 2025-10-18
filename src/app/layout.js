import Navbar from '@/components/Navbar';
import { WishlistProvider } from "@/context/WishlistContext";
import "./globals.css";
import 'leaflet/dist/leaflet.css';

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <WishlistProvider>
          <Navbar />
          {children}
        </WishlistProvider>
      </body>
    </html>
  );
}
