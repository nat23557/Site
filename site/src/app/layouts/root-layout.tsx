import { Outlet } from "react-router";
import { Navbar } from "@/app/components/navbar";
import { Footer } from "@/app/components/footer";
import { ScrollToTop } from "@/app/components/scroll-to-top";

export function RootLayout() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <Outlet />
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
}