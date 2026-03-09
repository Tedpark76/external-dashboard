import "./globals.css";

export const metadata = {
  title: "서비스 운영 대시보드",
  description: "외부 공개용 운영 대시보드",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}