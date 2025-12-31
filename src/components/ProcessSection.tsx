import { MessageSquare, Palette, Factory, Truck } from "lucide-react";

const ProcessSection = () => {
  const steps = [
    {
      icon: MessageSquare,
      step: "01",
      title: "Konsultasi",
      description:
        "Diskusikan kebutuhan Anda dengan tim kami untuk mendapatkan solusi terbaik.",
    },
    {
      icon: Palette,
      step: "02",
      title: "Desain",
      description:
        "Tim desain kami akan membuat mockup sesuai keinginan Anda.",
    },
    {
      icon: Factory,
      step: "03",
      title: "Produksi",
      description:
        "Proses produksi dengan quality control ketat di setiap tahap.",
    },
    {
      icon: Truck,
      step: "04",
      title: "Pengiriman",
      description:
        "Produk dikemas dengan aman dan dikirim tepat waktu ke lokasi Anda.",
    },
  ];

  return (
    <section id="proses" className="py-20 lg:py-32 bg-secondary">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block px-4 py-2 bg-primary/20 text-primary rounded-full text-sm font-semibold mb-4">
            Cara Kerja
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-secondary-foreground mb-4">
            Proses <span className="text-primary">Pemesanan</span>
          </h2>
          <p className="text-secondary-foreground/70 text-lg">
            Empat langkah mudah untuk mewujudkan pakaian custom impian Anda.
          </p>
        </div>

        {/* Process Steps */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((item, index) => (
            <div
              key={item.title}
              className="relative text-center animate-fade-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-1/2 w-full h-0.5 bg-primary/30" />
              )}

              {/* Icon */}
              <div className="relative inline-flex">
                <div className="w-24 h-24 bg-primary rounded-2xl flex items-center justify-center mx-auto shadow-glow">
                  <item.icon className="w-10 h-10 text-primary-foreground" />
                </div>
                <span className="absolute -top-2 -right-2 w-8 h-8 bg-secondary-foreground text-secondary rounded-full flex items-center justify-center text-sm font-bold">
                  {item.step}
                </span>
              </div>

              <h3 className="font-display text-xl font-bold text-secondary-foreground mt-6 mb-3">
                {item.title}
              </h3>
              <p className="text-secondary-foreground/70 max-w-xs mx-auto">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
