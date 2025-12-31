import { Shirt, Users, Trophy, Briefcase, Palette, Factory } from "lucide-react";

const ServicesSection = () => {
  const services = [
    {
      icon: Shirt,
      title: "Kaos Custom",
      description:
        "Pembuatan kaos custom dengan berbagai bahan premium, sablon berkualitas, dan desain sesuai keinginan.",
    },
    {
      icon: Briefcase,
      title: "Seragam Kerja",
      description:
        "Seragam kantor profesional dengan desain modern dan bahan nyaman untuk aktivitas sehari-hari.",
    },
    {
      icon: Trophy,
      title: "Jersey Olahraga",
      description:
        "Jersey tim olahraga dengan bahan dry-fit, printing sublimasi, dan desain yang sporty.",
    },
    {
      icon: Users,
      title: "Jaket & Hoodie",
      description:
        "Jaket dan hoodie custom untuk komunitas, organisasi, atau merchandise brand Anda.",
    },
    {
      icon: Palette,
      title: "Kemeja Custom",
      description:
        "Kemeja formal maupun casual dengan pilihan bahan katun, drill, atau oxford premium.",
    },
    {
      icon: Factory,
      title: "Produksi Massal",
      description:
        "Layanan produksi massal untuk kebutuhan bisnis dengan harga kompetitif dan kualitas terjaga.",
    },
  ];

  return (
    <section id="layanan" className="py-20 lg:py-32 bg-muted">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-semibold mb-4">
            Layanan Kami
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Solusi <span className="text-gradient">Konveksi Lengkap</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Kami menyediakan berbagai layanan pembuatan pakaian custom sesuai
            kebutuhan bisnis dan personal Anda.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="group bg-card p-8 rounded-2xl shadow-card hover:shadow-glow transition-all duration-300 hover:-translate-y-2 animate-fade-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-14 h-14 bg-gradient-primary rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <service.icon className="w-7 h-7 text-primary-foreground" />
              </div>
              <h3 className="font-display text-xl font-bold text-foreground mb-3">
                {service.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
