import { Award, Clock, ThumbsUp, Users } from "lucide-react";
import aboutImage from "@/assets/about-image.jpg";

const AboutSection = () => {
  const features = [
    {
      icon: Award,
      title: "Kualitas Terjamin",
      description: "Bahan premium dan jahitan berkualitas tinggi",
    },
    {
      icon: Clock,
      title: "Tepat Waktu",
      description: "Pengerjaan sesuai deadline yang disepakati",
    },
    {
      icon: ThumbsUp,
      title: "Harga Terbaik",
      description: "Harga kompetitif tanpa mengurangi kualitas",
    },
    {
      icon: Users,
      title: "Tim Profesional",
      description: "Didukung tim berpengalaman di bidangnya",
    },
  ];

  return (
    <section className="py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <div className="relative animate-fade-up">
            <div className="absolute -inset-4 bg-gradient-primary rounded-3xl opacity-20 blur-2xl" />
            <img
              src={aboutImage}
              alt="Tim Konveksi Profesional"
              className="relative rounded-3xl shadow-card w-full object-cover aspect-square"
            />
            {/* Experience Badge */}
            <div className="absolute -right-4 -bottom-4 md:-right-8 md:-bottom-8 bg-gradient-primary p-6 md:p-8 rounded-2xl shadow-glow">
              <p className="font-display text-4xl md:text-5xl font-bold text-primary-foreground">
                8+
              </p>
              <p className="text-primary-foreground/80 text-sm md:text-base">
                Tahun Pengalaman
              </p>
            </div>
          </div>

          {/* Content */}
          <div className="animate-fade-up" style={{ animationDelay: "0.2s" }}>
            <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-semibold mb-4">
              Mengapa Memilih Kami
            </span>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
              Partner Konveksi{" "}
              <span className="text-gradient">Terpercaya</span> Anda
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              Dengan pengalaman lebih dari 8 tahun, kami telah melayani ratusan
              klien dari berbagai industri. Komitmen kami adalah memberikan
              produk berkualitas dengan pelayanan terbaik.
            </p>

            {/* Features Grid */}
            <div className="grid sm:grid-cols-2 gap-6">
              {features.map((feature) => (
                <div key={feature.title} className="flex gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
