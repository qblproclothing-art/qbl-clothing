import { Button } from "@/components/ui/button";
import { ArrowRight, Phone, Mail, MapPin } from "lucide-react";

const CTASection = () => {
  return (
    <section id="kontak" className="py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="relative bg-gradient-primary rounded-3xl p-8 md:p-12 lg:p-16 overflow-hidden">
          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-secondary/10 rounded-full blur-3xl" />

          <div className="relative z-10 grid lg:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <div>
              <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mb-6">
                Siap Mewujudkan Pakaian Impian Anda?
              </h2>
              <p className="text-primary-foreground/80 text-lg mb-8">
                Konsultasikan kebutuhan konveksi Anda dengan tim kami. Gratis
                konsultasi dan penawaran harga terbaik!
              </p>
              <Button variant="cta" size="xl" asChild>
                <a href="https://wa.me/6281234567890" target="_blank" rel="noopener noreferrer">
                  Hubungi via WhatsApp
                  <ArrowRight className="w-5 h-5" />
                </a>
              </Button>
            </div>

            {/* Contact Info */}
            <div className="space-y-6">
              <div className="flex items-start gap-4 bg-secondary/10 p-6 rounded-2xl backdrop-blur-sm">
                <div className="w-12 h-12 bg-secondary rounded-xl flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-secondary-foreground" />
                </div>
                <div>
                  <p className="font-semibold text-primary-foreground mb-1">
                    Telepon / WhatsApp
                  </p>
                  <p className="text-primary-foreground/80">+62 812-3456-7890</p>
                </div>
              </div>

              <div className="flex items-start gap-4 bg-secondary/10 p-6 rounded-2xl backdrop-blur-sm">
                <div className="w-12 h-12 bg-secondary rounded-xl flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-secondary-foreground" />
                </div>
                <div>
                  <p className="font-semibold text-primary-foreground mb-1">
                    Email
                  </p>
                  <p className="text-primary-foreground/80">
                    info@konveksipro.com
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 bg-secondary/10 p-6 rounded-2xl backdrop-blur-sm">
                <div className="w-12 h-12 bg-secondary rounded-xl flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-secondary-foreground" />
                </div>
                <div>
                  <p className="font-semibold text-primary-foreground mb-1">
                    Lokasi
                  </p>
                  <p className="text-primary-foreground/80">
                    Jl. Industri Raya No. 123, Bandung, Jawa Barat
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
