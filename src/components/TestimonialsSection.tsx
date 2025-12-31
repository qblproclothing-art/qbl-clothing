import { Star, Quote } from "lucide-react";

const TestimonialsSection = () => {
  const testimonials = [
    {
      name: "Ahmad Wijaya",
      role: "CEO, PT Maju Bersama",
      content:
        "Kualitas seragam yang dipesan sangat memuaskan. Bahan nyaman dipakai dan jahitannya rapi. Pasti akan order lagi!",
      rating: 5,
    },
    {
      name: "Dewi Sartika",
      role: "Manager, Komunitas Lari Jakarta",
      content:
        "Jersey untuk komunitas kami dikerjakan dengan sangat profesional. Desain sesuai permintaan dan pengiriman tepat waktu.",
      rating: 5,
    },
    {
      name: "Budi Santoso",
      role: "Owner, Resto Nusantara",
      content:
        "Sudah 3 kali order seragam karyawan di sini. Pelayanan ramah, harga bersaing, dan hasil selalu memuaskan.",
      rating: 5,
    },
  ];

  return (
    <section id="testimoni" className="py-20 lg:py-32 bg-muted">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-semibold mb-4">
            Testimoni
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Apa Kata <span className="text-gradient">Klien Kami</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Kepuasan pelanggan adalah prioritas utama kami.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.name}
              className="bg-card p-8 rounded-2xl shadow-card relative animate-fade-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Quote Icon */}
              <Quote className="absolute top-6 right-6 w-10 h-10 text-primary/20" />

              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 text-primary fill-primary"
                  />
                ))}
              </div>

              {/* Content */}
              <p className="text-foreground mb-6 leading-relaxed">
                "{testimonial.content}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center">
                  <span className="text-primary-foreground font-bold">
                    {testimonial.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <p className="font-semibold text-foreground">
                    {testimonial.name}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
