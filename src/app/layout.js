import Script from "next/script";
import "./globals.css";

export const metadata = {
  title: "Calmind - Psychology, Therapy and Counseling Website Template",
  description: "Calmind - Psychology, Therapy and Counseling HTML Template",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/images/icon.webp" type="image/gif" sizes="16x16" />
        <link href="/css/bootstrap.min.css" rel="stylesheet" type="text/css" id="bootstrap" />
        <link href="/css/plugins.css" rel="stylesheet" type="text/css" />
        <link href="/css/swiper.css" rel="stylesheet" type="text/css" />
        <link href="/css/style.css" rel="stylesheet" type="text/css" />
        <link href="/css/coloring.css" rel="stylesheet" type="text/css" />
        <link id="colors" href="/css/colors/scheme-01.css" rel="stylesheet" type="text/css" />
      </head>
      <body>
        {children}
        <Script src="/js/vendors.js" strategy="afterInteractive" />
        <Script src="/js/designesia.js" strategy="afterInteractive" />
        <Script src="/js/custom-marquee.js" strategy="afterInteractive" />
        <Script src="/js/swiper.js" strategy="afterInteractive" />
        <Script src="/js/custom-swiper.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
