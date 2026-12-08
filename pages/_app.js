import "../styles/globals.css";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useRouter } from "next/router";
import Head from "next/head";
import Navbar from "../components/Navbar";

export default function MyApp({ Component, pageProps }) {
  const { asPath } = useRouter();
  const shouldReduceMotion = useReducedMotion();
  return (
    <>
      <Head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </Head>
      <Navbar />
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={asPath.split("?")[0]}
          className="pt-16"
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: shouldReduceMotion ? 0 : -8 }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.28,
            ease: "easeInOut",
          }}
        >
          <Component {...pageProps} />
        </motion.div>
      </AnimatePresence>
    </>
  );
}
