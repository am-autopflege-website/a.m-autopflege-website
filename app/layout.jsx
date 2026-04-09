export const metadata = {
  title: "A.M AUTOPFLEGE",
  description: "Professionelle Fahrzeugaufbereitung in Bad Nenndorf und Umgebung",
};

import "./globals.css";

export default function RootLayout({ children }) {
  return (
    <html lang="de">
      <body>{children}</body>
    </html>
  );
}
