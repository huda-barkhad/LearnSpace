import "./globals.css";
export const metadata = {
  title: "DocuMind • Document library",
  description:
    "Find a passage, compare sources and ask questions with citations.",
};
export default function Layout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
