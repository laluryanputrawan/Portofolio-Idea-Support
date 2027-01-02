import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ClientLogos from "@/components/ClientLogos";
import HomeShowcase from "@/components/HomeShowcase";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col justify-between bg-transparent selection:bg-[#0062E0] selection:text-white">
      {/* Top Navbar */}
      <Navbar activePage="Beranda" />

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col">
        {/* Hero Section */}
        <Hero />

        {/* Client Logos Section */}
        <ClientLogos />

        {/* Services & Featured Portfolio Showcase */}
        <HomeShowcase />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
