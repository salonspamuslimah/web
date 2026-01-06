import { Sparkles } from 'lucide-react';

export default function Hero() {
  const scrollToTreatments = () => {
    document.getElementById('treatments')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleBooking = () => {
    window.open('https://wa.me/6281234567890?text=Assalamualaikum, saya ingin booking treatment di Sofia Az Zahra', '_blank');
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-rose-50 via-amber-50 to-stone-100">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-32 h-32 border-2 border-rose-300 rounded-full"></div>
        <div className="absolute bottom-32 right-16 w-24 h-24 border-2 border-amber-300 rounded-full"></div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 border-2 border-rose-200 transform rotate-45"></div>
      </div>

      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/60 backdrop-blur-sm rounded-full mb-6 shadow-sm">
            <Sparkles className="w-4 h-4 text-rose-400" />
            <span className="text-sm text-stone-700 font-medium">Sofia Azzahra Salon & Spa</span>
          </div>

          <h1 className="text-4xl md:text-7xl lg:text-7xl font-bold text-stone-800 mb-8 leading-tight">
            Salon & Spa Muslimah<br />
            <span className="text-rose-400">for Your Halal Me Time</span>
          </h1>

          <p className="text-lg md:text-xl text-stone-600 mb-8 max-w-2xl mx-auto leading-relaxed">
            Tempat perawatan yang nyaman, dan private untuk muslimah di Cimahi.
            Ruangan tertutup, bisa lepas hijab dengan tenang.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button
              onClick={handleBooking}
              className="w-full sm:w-auto px-8 py-4 bg-rose-400 text-white font-semibold rounded-full hover:bg-rose-500 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            >
              Book Treatment
            </button>
            <button
              onClick={scrollToTreatments}
              className="w-full sm:w-auto px-8 py-4 bg-white text-stone-700 font-semibold rounded-full hover:bg-stone-50 transition-all shadow-md hover:shadow-lg"
            >
              See Treatment Menu
            </button>
          </div>

          <div className="mt-16 grid grid-cols-3 gap-8 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="text-3xl font-bold text-rose-400 mb-2">100%</div>
              <div className="text-sm text-stone-600">Muslimah Only</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-rose-400 mb-2">50+</div>
              <div className="text-sm text-stone-600">Treatment Options</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-rose-400 mb-2">Private</div>
              <div className="text-sm text-stone-600">Closed Rooms</div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-stone-50 to-transparent"></div>
    </section>
  );
}
