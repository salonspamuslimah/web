import { MapPin, Phone, Clock, Calendar } from 'lucide-react';

export default function Location() {
  const handleWhatsApp = () => {
    window.open('https://wa.me/6281235020325?text=Assalamualaikum, saya ingin booking treatment', '_blank');
  };

  const handleMaps = () => {
    window.open('https://maps.google.com/?q=Salon+Spa+Muslimah+Sofia+Az+Zahra+Cimahi', '_blank');
  };

  return (
    <section className="py-20 bg-gradient-to-br from-rose-50 via-amber-50 to-stone-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-stone-800 mb-4">
            Visit Us
          </h2>
          <p className="text-stone-600 max-w-2xl mx-auto">
            Temukan kami di Cimahi, Jawa Barat
          </p>
        </div>

        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div className="bg-white rounded-3xl p-8 shadow-sm">
              <h3 className="text-xl font-bold text-stone-800 mb-6">
                Contact Information
              </h3>

              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-rose-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-rose-500" />
                  </div>
                  <div>
                    <div className="font-semibold text-stone-800 mb-1">
                      Address
                    </div>
                    <p className="text-stone-600 text-sm">
                      No 81 A, Jl. Cihanjuang, Cibabat <br />
                      Kec. Cimahi Utara, Kota Cimahi, Jawa Barat
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-amber-500" />
                  </div>
                  <div>
                    <div className="font-semibold text-stone-800 mb-1">
                      Phone & WhatsApp
                    </div>
                    <p className="text-stone-600 text-sm">
                      +62 812-350-20325
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-stone-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-stone-600" />
                  </div>
                  <div>
                    <div className="font-semibold text-stone-800 mb-1">
                      Operating Hours
                    </div>
                    <p className="text-stone-600 text-sm">
                      Setiap Hari : 09:00 - 20:00
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-rose-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Calendar className="w-6 h-6 text-rose-500" />
                  </div>
                  <div>
                    <div className="font-semibold text-stone-800 mb-1">
                      Important Note
                    </div>
                    <p className="text-stone-600 text-sm">
                      Reservation by appointment is recommended, especially weekends and holidays
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-stone-100">
                <button
                  onClick={handleWhatsApp}
                  className="w-full px-6 py-3 bg-rose-400 text-white font-semibold rounded-full hover:bg-rose-500 transition-all shadow-md hover:shadow-lg"
                >
                  Book via WhatsApp
                </button>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl shadow-sm overflow-hidden">
            <div
              onClick={handleMaps}
              className="w-full h-full min-h-[400px] bg-stone-100 flex items-center justify-center cursor-pointer hover:bg-stone-200 transition-colors relative group"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-rose-400/10 to-amber-400/10"></div>
              <div className="relative z-10 text-center p-8">
                <MapPin className="w-16 h-16 text-rose-400 mx-auto mb-4" />
                <p className="text-stone-700 font-semibold mb-2">
                  View on Google Maps
                </p>
                <p className="text-sm text-stone-500">
                  Click to get directions
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
