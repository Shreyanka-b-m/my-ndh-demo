import styles from "./page.module.css";
import Image from 'next/image';
// import Poppins from 'next/font/google';

export const metadata = {
  title: "About Novel Dream Homes",
  description:
    "Homes for every dream and budget. Explore our listings today! Find your perfect home with us.",
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
    },
  },
};

export default function AboutPage() {
  return (
    <>
      <h1 className={styles.aboutHeading}>About Us</h1>
      <p>This is the content of the about page.</p>
    </>
  );
}
