import "./globals.css";
export const metadata = {
  title: "LearnSpace | Online learning management",
  description:
    "Publish courses, study lessons and track each learner’s progress independently.",
};
export default function Layout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
