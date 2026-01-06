import { Lock, Sparkles, Home, Tag } from 'lucide-react';

const benefits = [
  {
    icon: Lock,
    title: 'Muslimah-Only & Fully Private',
    description: 'No male staff, ruangan tertutup, bisa lepas hijab dengan tenang',
    color: 'rose'
  },
  {
    icon: Sparkles,
    title: 'Complete Hair, Body & Face Treatments',
    description: 'Dari haircut, massage, facial, hingga RF lipo slimming',
    color: 'amber'
  },
  {
    icon: Home,
    title: 'Warm Hospitality',
    description: 'Complimentary traditional drink setelah treatment',
    color: 'stone'
  },
  {
    icon: Tag,
    title: 'Affordable Packages with Clear Pricelist',
    description: 'Harga jelas, banyak pilihan paket combo yang value for money',
    color: 'rose'
  }
];

export default function Benefits() {
  return (
    <section className="py-20 bg-gradient-to-br from-stone-50 via-rose-50/30 to-amber-50/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-stone-800 mb-4">
            Why Choose Us
          </h2>
          <p className="text-stone-600 max-w-2xl mx-auto">
            Your trusted partner untuk halal self-care yang aman, nyaman, dan berkualitas
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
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
                className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all hover:-translate-y-1"
              >
                <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-4 ${bgColors[benefit.color as keyof typeof bgColors]}`}>
                  <Icon className={`w-7 h-7 ${textColors[benefit.color as keyof typeof textColors]}`} />
                </div>
                <h3 className="font-semibold text-stone-800 mb-2 text-lg">
                  {benefit.title}
                </h3>
                <p className="text-stone-600 text-sm leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
