import { Clock, Star } from 'lucide-react';

const packages = [
  {
    name: 'Full Body Spa Package',
    description: 'Paket relaksasi total dengan full body massage, scrub, sauna, masker badan, dan mandi bathub',
    duration: '150 minutes',
    price: 'IDR 349k',
    ideal: 'Perfect untuk deep relaxation',
    featured: true
  },
  {
    name: 'Hair Spa + Facial Totok',
    description: 'Kombinasi perawatan rambut intensif dan facial totok untuk rileksasi maksimal',
    duration: '90 minutes',
    price: 'IDR 240k',
    ideal: 'Great for self-care weekend',
    featured: true
  },
  {
    name: 'Creambath + Facial Totok',
    description: 'Creambath tradisional dengan berbagai varian aroma, dikombinasi dengan facial totok wajah',
    duration: '90 minutes',
    price: 'IDR 185k',
    ideal: 'Best value combo package',
    featured: false
  },
  {
    name: 'Full Body Massage + Breast + Ratus',
    description: 'Pijatan seluruh tubuh termasuk area payudara dan perawatan ratus miss V dengan ramuan herbal',
    duration: '90 minutes',
    price: 'IDR 250k',
    ideal: 'Ideal for new moms',
    featured: false
  },
  {
    name: 'Hair Cut + Full Body Spa + Manipadi',
    description: 'Ultimate pampering dengan potong rambut, full body spa, dan perawatan kuku lengkap',
    duration: '180 minutes',
    price: 'IDR 550k',
    ideal: 'Ultimate pampering session',
    featured: true
  },
  {
    name: 'Full Body Massage (120 min)',
    description: 'Extended full body massage untuk relaksasi mendalam dengan massage oil berkualitas',
    duration: '120 minutes',
    price: 'IDR 199k',
    ideal: 'For ultimate stress relief',
    featured: false
  }
];

export default function PopularPackages() {
  const handleBooking = (packageName: string) => {
    window.open(`https://wa.me/6281234567890?text=Assalamualaikum, saya ingin booking ${packageName}`, '_blank');
  };

  return (
    <section className="py-20 bg-gradient-to-br from-rose-50 via-amber-50 to-stone-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-stone-800 mb-4">
            Popular Packages
          </h2>
          <p className="text-stone-600 max-w-2xl mx-auto">
            Best-seller packages yang paling banyak dipilih oleh para sister kami
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {packages.map((pkg, index) => (
            <div
              key={index}
              className={`bg-white rounded-3xl p-6 shadow-md hover:shadow-2xl transition-all hover:-translate-y-1 ${
                pkg.featured ? 'ring-2 ring-rose-400 relative' : ''
              }`}
            >
              {pkg.featured && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <div className="bg-rose-400 text-white px-4 py-1 rounded-full text-xs font-semibold flex items-center gap-1">
                    <Star className="w-3 h-3 fill-current" />
                    Best Seller
                  </div>
                </div>
              )}

              <div className="mb-4">
                <h3 className="text-xl font-bold text-stone-800 mb-2">
                  {pkg.name}
                </h3>
                <p className="text-stone-600 text-sm leading-relaxed mb-3">
                  {pkg.description}
                </p>
                <div className="flex items-center gap-2 text-sm text-stone-500 mb-2">
                  <Clock className="w-4 h-4" />
                  <span>{pkg.duration}</span>
                </div>
                <p className="text-xs text-rose-500 italic">
                  {pkg.ideal}
                </p>
              </div>

              <div className="pt-4 border-t border-stone-200 flex items-center justify-between">
                <div>
                  <div className="text-2xl font-bold text-stone-800">
                    {pkg.price}
                  </div>
                </div>
                <button
                  onClick={() => handleBooking(pkg.name)}
                  className="px-6 py-2 bg-rose-400 text-white font-semibold rounded-full hover:bg-rose-500 transition-all text-sm"
                >
                  Book Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
