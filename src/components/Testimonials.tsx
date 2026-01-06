import { Quote, Star } from 'lucide-react';

const testimonials = [
  {
    name: '@aulliafirdaus',

    rating: 5,
    text: 'rekomen bgt pls!! semua cewe wajib kesini, murah, pelayananya enak, free bandrek🔝🔝',
 
  },
  {
    name: '@bymoondaisy ',
 
    rating: 5,
    text: 'beneran recommend bangett tempatnya nyaman pelayanannya juga bagus, pgn kesana lagii🥺💗',

  },
  {
    name: '@Poppy Hassan',

    rating: 5,
    text: 'salon khusus cewek yg rekomen bgt menurut aku! tempatnya nyaman,pelayanan oke, free minuman hangat juga. pkonya cocok bgt buat wanita yg berhijab💖',

  },
  {
    name: '@Naima Khoirun Nissa',

    rating: 5,
    text: 'nyaman sekali, suka dapet minuman tradisional😊 hasil nya memuaskan, teteh teteh nya ramah baik sangat dan cantik cantik masyaallah. BENER BENER PRIVATE BANGET BEST POKOKNYA MWAH 💋😻',

  },
  {
    name: '@Nayla Almaz Zahra',

    rating: 5,
    text: 'bestt banget, teteh teteh nya super duper ramah , baik sekali, cantik cantik lagi. PRIVATE SEKALI BENER BENER DIBUAT NYAMAN. PIJATAN NYA ENAKEN SEKALI BIKIN CANDU UHUY 😍🤩🤩',

  },
    {
    name: '@Farahh',

    rating: 5,
    text: 'salon muslimah ternyaman yg pernah aku datengin. suasana salonnya adem, sepi, dan bersih pastinya. oh iya wangi juga. semua staf disana ramah-ramah. aku td juga disuguhi bajigur. satu lg sih point plusnya, dr segi harga ini tuh affordable bgt. bakal jd salon langganan aku deh dr skrg',

  }
];

export default function Testimonials() {
  return (
    <section className="py-20 bg-gradient-to-br from-stone-50 via-rose-50/30 to-amber-50/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-stone-800 mb-4">
            What Our Sisters Say
          </h2>
          <p className="text-stone-600 max-w-2xl mx-auto">
            Testimoni dari para sister yang sudah merasakan treatment di Sofia Az Zahra
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl p-6 shadow-sm hover:shadow-lg transition-all"
            >
              <div className="flex items-start justify-between mb-4">
                <Quote className="w-8 h-8 text-rose-200" />
                <div className="flex gap-0.5">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-amber-400 fill-current" />
                  ))}
                </div>
              </div>

              <p className="text-stone-600 leading-relaxed mb-4 text-sm">
                "{testimonial.text}"
              </p>

              <div className="pt-4 border-t border-stone-100">
                <div className="font-semibold text-stone-800">
                  {testimonial.name}
                </div>
                <div className="text-sm text-stone-500">
                  {testimonial.location}
                </div>
                <div className="text-xs text-rose-500 mt-1">
                  {testimonial.treatment}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
