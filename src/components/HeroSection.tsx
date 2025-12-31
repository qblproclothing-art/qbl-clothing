import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  const features = [
    "Kualitas Premium",
    "Harga Kompetitif",
    "Pengerjaan Cepat",
  ];

  return (
    <section
      id="beranda"
      className="relative min-h-screen flex items-center pt-20 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-hero" />
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `url(${heroBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      {/* Decorative Elements */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-1/4 left-0 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-float" style={{ animationDelay: "2s" }} />

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="animate-fade-up">
            <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-semibold mb-6">
              #1 Jasa Konveksi Terpercaya
            </span>

            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6">
              Wujudkan{" "}
              <span className="text-gradient">Pakaian Custom</span>{" "}
              Impian Anda
            </h1>

            <p className="text-lg text-muted-foreground mb-8 max-w-lg">
              Spesialis pembuatan pakaian custom berkualitas tinggi untuk kebutuhan
              bisnis, komunitas, dan event Anda. Dari desain hingga produksi,
              kami siap membantu.
            </p>

            {/* Features */}
            <div className="flex flex-wrap gap-4 mb-8">
              {features.map((feature) => (
                <div
                  key={feature}
                  className="flex items-center gap-2 text-foreground"
                >
                  <CheckCircle2 className="w-5 h-5 text-primary" />
                  <span className="font-medium">{feature}</span>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="hero" size="xl" asChild>
                <a href="#kontak">
                  Konsultasi Gratis
                  <ArrowRight className="w-5 h-5" />
                </a>
              </Button>
              <Button variant="heroOutline" size="xl" asChild>
                <a href="#portfolio">Lihat Portfolio</a>
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mt-12 pt-8 border-t border-border">
              <div>
                <p className="font-display text-3xl font-bold text-foreground">500+</p>
                <p className="text-sm text-muted-foreground">Klien Puas</p>
              </div>
              <div>
                <p className="font-display text-3xl font-bold text-foreground">10K+</p>
                <p className="text-sm text-muted-foreground">Produk Dibuat</p>
              </div>
              <div>
                <p className="font-display text-3xl font-bold text-foreground">8+</p>
                <p className="text-sm text-muted-foreground">Tahun Pengalaman</p>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative hidden lg:block animate-fade-up" style={{ animationDelay: "0.2s" }}>
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-primary rounded-3xl opacity-20 blur-2xl" />
              <img
                src={heroBg}
                alt="Jasa Konveksi Pakaian Custom Berkualitas"
                className="relative rounded-3xl shadow-card w-full object-cover aspect-[4/3]"
              />
              {/* Floating Card */}
              <div className="absolute -left-8 bottom-8 bg-card p-6 rounded-2xl shadow-card animate-float">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Garansi Kualitas</p>
                    <p className="text-sm text-muted-foreground">100% Kepuasan</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
