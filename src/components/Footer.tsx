import { Instagram, MapPin, Phone, Mail } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleDownloadPricelist = () => {
    const link = document.createElement('a');
    link.href = '/pricelist_agt_2025_(1)_compressed.pdf';
    link.download = 'Sofia_Az_Zahra_Pricelist.pdf';
    link.click();
  };

  return (
    <footer className="bg-stone-800 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-bold mb-4 text-rose-300">
              Sofia Az Zahra
            </h3>
            <p className="text-stone-300 text-sm leading-relaxed">
              Salon & Spa Muslimah yang menyediakan tempat perawatan syar'i, nyaman, dan private untuk muslimah di Cimahi.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#treatments" className="text-stone-300 hover:text-rose-300 transition-colors">
                  Treatment Menu
                </a>
              </li>
              <li>
                <button onClick={handleDownloadPricelist} className="text-stone-300 hover:text-rose-300 transition-colors">
                  Download Pricelist
                </button>
              </li>
              <li>
                <a href="#location" className="text-stone-300 hover:text-rose-300 transition-colors">
                  Location
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/6281235020325?text=Assalamualaikum, saya ingin booking treatment"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-stone-300 hover:text-rose-300 transition-colors"
                >
                  Book Now
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm text-stone-300">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>No 81 A, Jl. Cihanjuang, Cibabat, Kec. Cimahi Utara, Kota Cimahi, Jawa Barat</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 flex-shrink-0" />
                <span>+62 812-3502-0325</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 flex-shrink-0" />
                <span>salonspamuslimahsofiaazzahra@gmail.com</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Follow Us</h4>
            <p className="text-stone-300 text-sm mb-4">
              Stay updated dengan treatment baru dan promo special!
            </p>
            <div className="flex gap-3">
              <a
                href="https://www.instagram.com/sazsalonspa"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-stone-700 rounded-full flex items-center justify-center hover:bg-rose-400 transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
 
            </div>
          </div>
        </div>

        <div className="border-t border-stone-700 pt-8 text-center">
          <p className="text-stone-400 text-sm">
            {currentYear} Salon & Spa Muslimah Sofia Az Zahra. All rights reserved.
          </p>
          <p className="text-stone-500 text-xs mt-2">
            Muslimah-only sanctuary for halal self-care
          </p>
        </div>
      </div>
    </footer>
  );
}
