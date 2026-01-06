import { ChevronDown } from 'lucide-react';
import { useState } from 'react';

const faqs = [
  {
    question: 'Apakah ini khusus perempuan?',
    answer: 'Ya, 100% muslimah-only. Tidak ada male clients atau male staff sama sekali. Semua therapist dan staff adalah perempuan muslimah, jadi kamu bisa merasa aman dan nyaman.'
  },
  {
    question: 'Apakah harus booking dulu?',
    answer: 'Booking sangat direkomendasikan, terutama untuk weekend dan holiday. Kamu bisa booking via WhatsApp atau langsung datang, tapi dengan booking kamu akan dapat slot treatment yang pasti dan tidak perlu menunggu lama.'
  },
  {
    question: 'Apakah hijab-friendly dan private?',
    answer: 'Absolutely! Ruangan treatment semuanya tertutup dan private. Kamu bisa lepas hijab dengan tenang tanpa khawatir. Privacy adalah prioritas utama kami.'
  },
  {
    question: 'Apakah tersedia paket rombongan / arisan / bridal?',
    answer: 'Yes! Kami melayani paket untuk group, arisan, bridal shower, dan pre-wedding treatment. Silakan hubungi kami untuk discuss kebutuhan dan special package untuk group kamu.'
  },
  {
    question: 'Berapa lama treatment biasanya?',
    answer: 'Tergantung jenis treatment yang dipilih. Treatment cepat seperti haircut sekitar 30 menit, sedangkan paket lengkap seperti Full Body Spa bisa 2.5-3 jam. Semua durasi sudah tertera di pricelist.'
  },
  {
    question: 'Apakah ada biaya tambahan selain yang tertera di pricelist?',
    answer: 'Tidak ada biaya tersembunyi. Harga yang tertera sudah final dan sudah termasuk complimentary traditional drink. Sangat transparent!'
  },
  {
    question: 'Metode pembayaran apa saja yang diterima?',
    answer: 'Kami menerima cash dan transfer (BCA, Mandiri, BRI). Untuk pembayaran transfer, mohon konfirmasi terlebih dahulu.'
  },
  {
    question: 'Apakah bisa reschedule atau cancel appointment?',
    answer: 'Bisa, tapi mohon informasikan minimal H-1 agar kami bisa atur ulang jadwal. Untuk last-minute cancellation mungkin ada kebijakan tertentu, jadi lebih baik hubungi kami sesegera mungkin.'
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-stone-800 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-stone-600 max-w-2xl mx-auto">
            Ada pertanyaan? Kami punya jawabannya!
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-stone-50 to-white rounded-2xl shadow-sm overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-stone-50/50 transition-colors"
              >
                <span className="font-semibold text-stone-800 pr-4">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-rose-400 flex-shrink-0 transition-transform ${
                    openIndex === index ? 'transform rotate-180' : ''
                  }`}
                />
              </button>

              {openIndex === index && (
                <div className="px-6 pb-5">
                  <p className="text-stone-600 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-stone-600 mb-4">
            Masih ada pertanyaan lain?
          </p>
          <button
            onClick={() => window.open('https://wa.me/6281235020325?text=Assalamualaikum, saya punya pertanyaan tentang treatment', '_blank')}
            className="px-8 py-3 bg-rose-400 text-white font-semibold rounded-full hover:bg-rose-500 transition-all shadow-lg hover:shadow-xl"
          >
            Chat Us on WhatsApp
          </button>
        </div>
      </div>
    </section>
  );
}
