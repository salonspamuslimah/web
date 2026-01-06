import { Heart, Shield, Sparkles } from 'lucide-react';

export default function About() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-stone-800 mb-4">
              Welcome to Sofia Az Zahra
            </h2>
            <div className="w-24 h-1 bg-rose-400 mx-auto rounded-full"></div>
          </div>

          <div className="prose prose-lg max-w-none text-stone-600 space-y-6">
            <p className="text-center text-lg leading-relaxed">
              Sofia Az Zahra adalah <strong className="text-stone-800">Salon & Spa Muslimah</strong> yang
              memberikan layanan khusus untuk perempuan di Cimahi, Jawa Barat.
              Kami memahami pentingnya privacy dan kenyamanan dalam merawat diri sesuai syariat.
            </p>

            <div className="grid md:grid-cols-3 gap-6 mt-12">
              <div className="bg-rose-50 rounded-2xl p-6 text-center">
                <div className="w-12 h-12 bg-rose-400 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold text-stone-800 mb-2">100% Private</h3>
                <p className="text-sm text-stone-600">
                  No male staff, ruangan tertutup, privacy terjaga sepenuhnya
                </p>
              </div>

              <div className="bg-amber-50 rounded-2xl p-6 text-center">
                <div className="w-12 h-12 bg-amber-400 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold text-stone-800 mb-2">Complete Treatments</h3>
                <p className="text-sm text-stone-600">
                  Perawatan rambut, badan, dan wajah dengan sentuhan professional
                </p>
              </div>

              <div className="bg-stone-100 rounded-2xl p-6 text-center">
                <div className="w-12 h-12 bg-stone-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold text-stone-800 mb-2">Warm Hospitality</h3>
                <p className="text-sm text-stone-600">
                  Complimentary traditional drink setelah treatment
                </p>
              </div>
            </div>

            <p className="text-center mt-8 text-stone-600">
              Cocok untuk daily self-care, pre-wedding preparation, dan special occasions.
              Let us pamper you in a safe, comfortable, and syar'i environment.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
