import { Facebook, Instagram, Twitter, Youtube } from "lucide-react";

const Footer = () => {
  const footerLinks = {
    layanan: [
      { name: "Kaos Custom", href: "#" },
      { name: "Seragam Kerja", href: "#" },
      { name: "Jersey Olahraga", href: "#" },
      { name: "Jaket & Hoodie", href: "#" },
    ],
    perusahaan: [
      { name: "Tentang Kami", href: "#" },
      { name: "Portfolio", href: "#portfolio" },
      { name: "Testimoni", href: "#testimoni" },
      { name: "Karir", href: "#" },
    ],
    bantuan: [
      { name: "FAQ", href: "#" },
      { name: "Cara Order", href: "#proses" },
      { name: "Kebijakan Privasi", href: "#" },
      { name: "Syarat & Ketentuan", href: "#" },
    ],
  };

  const socialLinks = [
    { icon: Facebook, href: "#", label: "Facebook" },
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Youtube, href: "#", label: "YouTube" },
  ];

  return (
    <footer className="bg-secondary pt-16 pb-8">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <a href="#beranda" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center">
                <span className="font-display font-bold text-xl text-primary-foreground">
                  K
                </span>
              </div>
              <span className="font-display font-bold text-xl text-secondary-foreground">
                Konveksi<span className="text-primary">Pro</span>
              </span>
            </a>
            <p className="text-secondary-foreground/70 mb-6 max-w-sm">
              Jasa konveksi profesional untuk pembuatan pakaian custom
              berkualitas. Melayani seluruh Indonesia dengan harga kompetitif.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="w-10 h-10 bg-secondary-foreground/10 rounded-lg flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-display font-bold text-secondary-foreground mb-4">
              Layanan
            </h4>
            <ul className="space-y-3">
              {footerLinks.layanan.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-secondary-foreground/70 hover:text-primary transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-secondary-foreground mb-4">
              Perusahaan
            </h4>
            <ul className="space-y-3">
              {footerLinks.perusahaan.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-secondary-foreground/70 hover:text-primary transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-secondary-foreground mb-4">
              Bantuan
            </h4>
            <ul className="space-y-3">
              {footerLinks.bantuan.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-secondary-foreground/70 hover:text-primary transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-secondary-foreground/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-secondary-foreground/50 text-sm">
              © 2025 KonveksiPro. All rights reserved.
            </p>
            <p className="text-secondary-foreground/50 text-sm">
              Dibuat dengan ❤️ di Indonesia
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
