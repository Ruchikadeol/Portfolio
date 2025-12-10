import "./globals.css";
import "@/app/style.css"
import { Poppins } from "next/font/google";

// Configure the font with specific weights
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap", // Matches your desired font-display setting
});
import { METADATA } from "./metadata";
import Navbar from "./components/Navbar";
import { SideBar } from "./components/sidebar/SideBar";

export const metadata = METADATA

export default async function RootLayout({ children }: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={poppins.className}>
      <body>       
        <main>
          <SideBar />
          <div className="main-content">
            <Navbar />
            {children}
          </div>
        </main>
      </body>
    </html>
  );
}
