import { Scissors, Flower2, Sparkles, Wind, PackageOpen } from 'lucide-react';

const categories = [
  {
    icon: Scissors,
    title: 'Hair Care',
    description: 'Complete hair treatments untuk kesehatan rambutmu',
    treatments: [
      'Haircut & Styling',
      'Creambath Tradisional',
      'Hair Mask & Hair Spa',
      'Coloring, Highlight, Balayage',
      'Smoothing & Keratin',
      'Anti-Hairfall & Anti-Dandruff'
    ],
    price: 'from IDR 35k',
    color: 'rose'
  },
  {
    icon: Flower2,
    title: 'Body Treatment',
    description: 'Relaksasi total untuk tubuh yang lelah',
    treatments: [
      'Full Body Massage',
      'Hot Stone Massage',
      'Body Scrub & Body Spa',
      'Back Massage',
      'Reflexology',
      'RF Lipo Slimming'
    ],
    price: 'from IDR 55k',
    color: 'amber'
  },
  {
    icon: Sparkles,
    title: 'Face Treatment',
    description: 'Perawatan wajah untuk kulit glowing',
    treatments: [
      'Facial + Totok Wajah',
      'Facial Detox',
      'Facial + Hot Stone',
      'RF Lipo Wajah',
      'RF Lipo Double Chin'
    ],
    price: 'from IDR 40k',
    color: 'stone'
  },
  {
    icon: Wind,
    title: 'Waxing',
    description: 'Hair removal yang aman dan nyaman',
    treatments: [
      'Armpit Waxing',
      'Hand Waxing',
      'Foot Waxing',
      'Combination Waxing'
    ],
    price: 'from IDR 60k',
    color: 'rose'
  },
  {
    icon: PackageOpen,
    title: 'Combo Packages',
    description: 'Paket kombinasi hemat dan praktis',
    treatments: [
      'Haircut + Creambath',
      'Full Body Spa + Manipadi',
      'Full Body Massage + Ratus',
      'Creambath + Facial',
      'Hair Spa + Reflexology',
      'And many more...'
    ],
    price: 'from IDR 145k',
    color: 'amber'
  }
];

export default function TreatmentCategories() {
  const handleDownloadPricelist = () => {
    const link = document.createElement('a');
    link.href = '/PRICELIST AGT 2025.pdf';
    link.download = 'Sofia_Az_Zahra_Pricelist.pdf';
    link.click();
  };

  return (
    <section id="treatments" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-stone-800 mb-4">
            Treatment Categories
          </h2>
          <p className="text-stone-600 max-w-2xl mx-auto mb-6">
            Pilih dari berbagai kategori treatment yang kami tawarkan
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto mb-12">
          {categories.map((category, index) => {
            const Icon = category.icon;
            const bgColors = {
              rose: 'bg-rose-100',
              amber: 'bg-amber-100',
              stone: 'bg-stone-100'
            };
            const textColors = {
              rose: 'text-rose-500',
              amber: 'text-amber-500',
              stone: 'text-stone-500'
            };
            return (
              <div
                key={index}
                className="bg-gradient-to-br from-stone-50 to-white rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all hover:-translate-y-1 border border-stone-100"
              >
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-4 ${bgColors[category.color as keyof typeof bgColors]}`}>
                  <Icon className={`w-8 h-8 ${textColors[category.color as keyof typeof textColors]}`} />
                </div>
                <h3 className="text-xl font-bold text-stone-800 mb-2">
                  {category.title}
                </h3>
                <p className="text-stone-600 text-sm mb-4">
                  {category.description}
                </p>
                <ul className="space-y-2 mb-4">
                  {category.treatments.map((treatment, idx) => (
                    <li key={idx} className="text-sm text-stone-600 flex items-start">
                      <span className="text-rose-400 mr-2">•</span>
                      <span>{treatment}</span>
                    </li>
                  ))}
                </ul>
                <div className="pt-4 border-t border-stone-200">
                  <span className="text-rose-500 font-semibold">{category.price}</span>
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-center space-y-4">
          <button
            onClick={handleDownloadPricelist}
            className="px-8 py-4 bg-stone-800 text-white font-semibold rounded-full hover:bg-stone-700 transition-all shadow-lg hover:shadow-xl inline-block"
          >
            Download Full Pricelist (PDF)
          </button>
          <p className="text-sm text-stone-500">
            Complete pricelist dengan detail semua treatment
          </p>
        </div>
      </div>
    </section>
  );
}
