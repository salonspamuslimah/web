import { MessageCircle, Clock, Sparkles, Coffee } from 'lucide-react';

const steps = [
  {
    icon: MessageCircle,
    number: '01',
    title: 'Book Your Slot',
    description: 'Hubungi kami via WhatsApp atau booking online untuk pilih treatment dan jadwal yang kamu mau',
    color: 'rose'
  },
  {
    icon: Clock,
    number: '02',
    title: 'Datang 10-15 Menit Lebih Awal',
    description: 'Tiba sedikit lebih awal untuk check-in dan persiapan sebelum treatment dimulai',
    color: 'amber'
  },
  {
    icon: Sparkles,
    number: '03',
    title: 'Nikmati Treatment',
    description: 'Relax dan nikmati treatment di ruangan yang nyaman, tertutup, dan private. Lepas hijab dengan tenang',
    color: 'stone'
  },
  {
    icon: Coffee,
    number: '04',
    title: 'Feel Refreshed & Relaxed',
    description: 'Treatment selesai, rasakan badan ringan dan fresh sepanjang hari!',
    color: 'rose'
  }
];

export default function ExperienceFlow() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-stone-800 mb-4">
            Your Experience Flow
          </h2>
          <p className="text-stone-600 max-w-2xl mx-auto">
            Proses mudah dan nyaman dari booking hingga selesai treatment
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {steps.map((step, index) => {
              const Icon = step.icon;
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
                  className="relative"
                >
                  <div className="bg-gradient-to-br from-stone-50 to-white rounded-3xl p-8 shadow-sm hover:shadow-lg transition-all h-full">
                    <div className="flex items-start gap-4">
                      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 ${bgColors[step.color as keyof typeof bgColors]}`}>
                        <Icon className={`w-7 h-7 ${textColors[step.color as keyof typeof textColors]}`} />
                      </div>
                      <div className="flex-1">
                        <div className="text-sm font-bold text-rose-400 mb-1">
                          {step.number}
                        </div>
                        <h3 className="text-xl font-bold text-stone-800 mb-2">
                          {step.title}
                        </h3>
                        <p className="text-stone-600 leading-relaxed">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  </div>

                  {index < steps.length - 1 && (
                    <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-0.5 bg-rose-200 z-10"></div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-12 text-center">
          <div className="inline-block bg-amber-50 rounded-2xl px-8 py-6 max-w-2xl">
            <p className="text-stone-700 leading-relaxed">
              <strong className="text-stone-800">Pro tip:</strong> Reservation by appointment is strongly recommended,
              especially untuk weekend dan holiday. Book sekarang untuk dapatkan slot yang kamu inginkan!
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
