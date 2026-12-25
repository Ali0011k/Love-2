import "@fontsource-variable/vazirmatn/index.css";
import "@fontsource/caveat/700.css";
import "./style.css";
export const metadata = {
  title: "هانا جان، ببخش منو | علی",
  robots: { index: false, follow: false },
};
export default function Layout({ children }) {
  return (
    <html lang="fa" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
