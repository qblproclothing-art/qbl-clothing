import { Helmet } from "react-helmet-async";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import AboutSection from "@/components/AboutSection";
import PortfolioSection from "@/components/PortfolioSection";
import ProcessSection from "@/components/ProcessSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

const Index = () => {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "KonveksiPro",
    description:
      "Jasa konveksi profesional untuk pembuatan pakaian custom berkualitas. Melayani pembuatan kaos, seragam, jersey, jaket, dan kemeja custom.",
    url: "https://konveksipro.com",
    telephone: "+62-812-3456-7890",
    email: "info@konveksipro.com",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Jl. Industri Raya No. 123",
      addressLocality: "Bandung",
      addressRegion: "Jawa Barat",
      addressCountry: "ID",
    },
    priceRange: "$$",
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "08:00",
      closes: "17:00",
    },
    sameAs: [
      "https://facebook.com/konveksipro",
      "https://instagram.com/konveksipro",
    ],
  };

  return (
    <>
      <Helmet>
        <title>KonveksiPro - Jasa Konveksi Pakaian Custom Berkualitas #1 di Indonesia</title>
        <meta
          name="description"
          content="Jasa konveksi profesional untuk pembuatan pakaian custom berkualitas. Melayani kaos, seragam kerja, jersey olahraga, jaket, dan kemeja custom dengan harga kompetitif."
        />
        <meta
          name="keywords"
          content="konveksi, jasa konveksi, pakaian custom, kaos custom, seragam kerja, jersey olahraga, jaket custom, konveksi bandung, konveksi jakarta"
        />
        <meta name="robots" content="index, follow" />
        <meta name="author" content="KonveksiPro" />
        <link rel="canonical" href="https://konveksipro.com" />

        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta property="og:title" content="KonveksiPro - Jasa Konveksi Pakaian Custom #1" />
        <meta
          property="og:description"
          content="Wujudkan pakaian custom impian Anda. Kualitas premium, harga kompetitif, pengerjaan cepat."
        />
        <meta property="og:url" content="https://konveksipro.com" />
        <meta property="og:site_name" content="KonveksiPro" />
        <meta property="og:locale" content="id_ID" />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="KonveksiPro - Jasa Konveksi Pakaian Custom #1" />
        <meta
          name="twitter:description"
          content="Wujudkan pakaian custom impian Anda. Kualitas premium, harga kompetitif."
        />

        {/* Structured Data */}
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      </Helmet>

      <main>
        <Navbar />
        <HeroSection />
        <ServicesSection />
        <AboutSection />
        <PortfolioSection />
        <ProcessSection />
        <TestimonialsSection />
        <CTASection />
        <Footer />
      </main>
    </>
  );
};

export default Index;
