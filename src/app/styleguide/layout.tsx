import { Exo_2, Plus_Jakarta_Sans } from "next/font/google";
import "./styleguide.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
});

const exo2 = Exo_2({
  subsets: ["latin"],
  variable: "--font-racing",
});

export default function StyleguideLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={`sg-body sg-wrapper ${plusJakarta.variable} ${exo2.variable}`}>
      {children}
    </div>
  );
}
