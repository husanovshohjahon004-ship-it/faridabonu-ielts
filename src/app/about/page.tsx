'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, BookOpen, Star, Target, Compass, Sparkles } from 'lucide-react';

const scorecardSubScores = [
  { 
    name: 'Listening', 
    score: '9.0', 
    strategy: 'Faol Tinglash va kalit so\'zlarni oldindan bashorat qilish orqali barcha savollarga 100% diqqatni qaratish strategiyasi.',
    accent: '#ef4444' 
  },
  { 
    name: 'Reading', 
    score: '9.0', 
    strategy: 'Skimming va Scanning emas, balki context-based reading ya\'ni matn mantig\'ini tushunish orqali vaqtni tejash usuli.',
    accent: '#3b82f6' 
  },
  { 
    name: 'Speaking', 
    score: '8.5', 
    strategy: 'Idiomatik iboralar, tabiiy bog\'lovchilar (collocations) va eng muhimi — imtihon oluvchi bilan erkin muloqot qilish psixologiyasi.',
    accent: '#10b981' 
  },
  { 
    name: 'Writing', 
    score: '7.5', 
    strategy: 'Mantiqiy bog\'liqlik (Coherence & Cohesion) va topshiriq talablarini to\'liq tushunish orqali murakkab g\'oyalarni sodda akademik tilda bayon etish.',
    accent: '#f59e0b' 
  }
];

const timelineData = [
  {
    year: '2024',
    title: 'Professional Faoliyat Boshlanishi',
    desc: 'IELTS 8.5 ballni qo\'lga kiritish va shaxsiy metodologiyani ishlab chiqish. Ilk pilot guruhda 15 ta talaba bilan 100% natija (barcha talabalar 7.0+ ball to\'plashdi).'
  },
  {
    year: '2025',
    title: 'Natijalar Kengayishi',
    desc: 'Mentorlik dasturlarining keng miqyosda yo\'lga qo\'yilishi va faol talabalar sonining 150 tadan oshishi. Writing tekshirish bo\'yicha interaktiv prototip tizimning yaratilishi.'
  },
  {
    year: '2026',
    title: 'Natijador Ekotizim',
    desc: '300 dan ortiq muvaffaqiyatli bitiruvchilar, o\'rtacha 7.5 band natija. O\'zbekistondagi eng talabchan va natijaga yo\'naltirilgan intensiv IELTS mentorlik ekotizimi.'
  }
];

export default function About() {
  const [activeScoreIdx, setActiveScoreIdx] = useState<number | null>(null);

  return (
    <div style={{ position: 'relative', overflow: 'hidden', padding: '4rem 0' }}>
      
      {/* Background decorations */}
      <div className="glow-blur" style={{ top: '15%', left: '0' }}></div>
      <div className="glow-blur glow-blur-cyan" style={{ bottom: '20%', right: '0' }}></div>

      <div className="container" style={{ position: 'relative', zIndex: 5 }}>
        
        {/* Header section */}
        <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
          <div className="badge" style={{ marginBottom: '1rem' }}>
            <Sparkles size={14} style={{ marginRight: '0.5rem', color: '#c084fc' }} />
            Shaxsiy Tajriba va Falsafa
          </div>
          <h1 style={{ fontSize: 'clamp(2rem, 5vw, 3rem)' }}>Faridabonu Husanboyeva haqida</h1>
          <p style={{ maxWidth: '600px', margin: '0 auto', marginTop: '1rem' }}>
            IELTS topshirish faqat ingliz tilini mukammal bilish emas. Bu imtihon qoidalari, baholash mezonlari va mantiqiy o'yinni to'g'ri tushunish demakdir.
          </p>
        </div>

        {/* 1. Hero Story Section */}
        <div className="grid-2" style={{ marginBottom: '6rem' }}>
          
          {/* Portrait Container */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            style={{
              position: 'relative',
              borderRadius: '20px',
              overflow: 'hidden',
              height: '420px',
              border: '1px solid var(--border-color)',
              background: 'linear-gradient(135deg, rgba(255,255,255,0.02) 0%, rgba(139,92,246,0.05) 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 20px 45px rgba(0,0,0,0.3)'
            }}
          >
            {/* Visual representation of an IELTS Mentor portrait */}
            <div style={{ textAlign: 'center', padding: '2rem' }}>
              <div style={{ 
                width: '120px', height: '120px', borderRadius: '50%', margin: '0 auto 1.5rem auto',
                background: 'linear-gradient(135deg, var(--accent-primary) 0%, var(--accent-secondary) 100%)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: '0 0 30px rgba(139, 92, 246, 0.4)'
              }}>
                <Award size={64} style={{ color: '#fff' }} />
              </div>
              <h2 style={{ fontSize: '1.75rem', marginBottom: '0.5rem' }}>Faridabonu</h2>
              <p className="badge badge-green" style={{ textTransform: 'none', fontWeight: 600 }}>
                IELTS Overall 8.5 Mentor
              </p>
              <div style={{ marginTop: '1.5rem', display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>📊 2 Yil Tajriba</span>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>🎓 300+ Bitiruvchilar</span>
              </div>
            </div>
            
            {/* Ambient neon lines */}
            <div style={{
              position: 'absolute', bottom: '0', left: '0', right: '0', height: '4px',
              background: 'linear-gradient(to right, var(--accent-primary), var(--accent-secondary))'
            }}></div>
          </motion.div>

          {/* Biography details */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}
          >
            <h2 style={{ fontSize: '1.85rem', marginBottom: '1.5rem', fontFamily: 'var(--font-display)' }}>
              "Mening maqsadim — shunchaki grammatika o'rgatish emas, balki imtihon komissiyasi kutayotgan javobni berishni o'rgatish."
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', fontSize: '1.05rem', color: 'var(--text-secondary)' }}>
              <p>
                Salom, men Faridabonu Husanboyevaman. IELTS 8.5 shaxsiy natijam (Listening 9.0, Reading 9.0, Speaking 8.5, Writing 7.5) orqali IELTS sertifikatini olishdagi barcha to'siqlar va muammolarni yaqindan tahlil qilganman. 
              </p>
              <p>
                2 yillik professional faoliyatim mobaynida men an'anaviy yodlash usullaridan butunlay voz kechib, mantiq va tizimli o'rganishga asoslangan SaaS modelidagi darslik tizimini yaratdim. Mening talabalarim imtihondagi savollar qiyinligidan qo'rqishmaydi, chunki ular savollarning tuzilishi va tuzuvchilarning mantiqiy rejasini oldindan bilishadi.
              </p>
              <p>
                Bizning o'quv dasturlarimiz individual feedbackga asoslangan bo'lib, har bir Speaking javobi va Writing inshosi men tomonidan shaxsan tahlil qilinadi va o'quvchiga audiotahlil ko'rinishida yuboriladi.
              </p>
            </div>
          </motion.div>

        </div>

        {/* 2. Interactive IELTS Scorecard Section */}
        <section style={{ marginBottom: '6rem' }}>
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2 style={{ fontSize: '2rem', marginBottom: '0.75rem' }}>Mening Shaxsiy IELTS 8.5 Sertifikatim</h2>
            <p style={{ color: 'var(--text-secondary)' }}>Ballar ustiga sichqonchani olib boring yoki bosing va har bir bo'lim bo'yicha mening maxsus yondashuvimni bilib oling.</p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '1.5rem'
          }}>
            {scorecardSubScores.map((s, idx) => (
              <div
                key={s.name}
                className="glass-card"
                style={{
                  textAlign: 'center',
                  padding: '2.5rem 1.5rem',
                  cursor: 'pointer',
                  borderWidth: '1px',
                  borderColor: activeScoreIdx === idx ? s.accent : 'var(--border-color)',
                  backgroundColor: activeScoreIdx === idx ? 'var(--bg-tertiary)' : 'var(--bg-secondary)',
                  boxShadow: activeScoreIdx === idx ? `0 10px 30px -10px ${s.accent}40` : 'none',
                  transition: 'all 0.3s'
                }}
                onMouseEnter={() => setActiveScoreIdx(idx)}
                onMouseLeave={() => setActiveScoreIdx(null)}
                onClick={() => setActiveScoreIdx(activeScoreIdx === idx ? null : idx)}
              >
                <span style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05rem', color: 'var(--text-muted)' }}>
                  {s.name}
                </span>
                <div style={{ fontSize: '3.5rem', fontWeight: 800, color: s.accent, fontFamily: 'var(--font-display)', margin: '0.5rem 0' }}>
                  {s.score}
                </div>
                <div style={{ 
                  fontSize: '0.85rem', 
                  color: activeScoreIdx === idx ? '#fff' : 'var(--text-secondary)',
                  transition: 'color 0.2s',
                  lineHeight: '1.5'
                }}>
                  {activeScoreIdx === idx ? s.strategy : "Batafsil ma'lumot olish uchun bosing"}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 3. Journey Timeline Section */}
        <section style={{ marginBottom: '6rem' }}>
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <h2 style={{ fontSize: '2rem', marginBottom: '0.75rem' }}>Professional Yo'limiz</h2>
            <p style={{ color: 'var(--text-secondary)' }}>Muvaffaqiyatlarimiz va talabalarni tayyorlashdagi rivojlanish xronologiyasi.</p>
          </div>

          <div style={{ maxWidth: '800px', margin: '0 auto', position: 'relative', paddingLeft: '2rem', borderLeft: '2px dashed var(--border-color)' }}>
            {timelineData.map((t, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                style={{ position: 'relative', marginBottom: '3rem' }}
              >
                {/* timeline indicator dot */}
                <div style={{
                  position: 'absolute', left: '-2.75rem', top: '0.25rem', width: '20px', height: '20px', borderRadius: '50%',
                  backgroundColor: 'var(--bg-primary)', border: '4px solid var(--accent-primary)',
                  boxShadow: '0 0 10px rgba(139, 92, 246, 0.4)'
                }}></div>

                <div className="glass-card" style={{ padding: '1.75rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.75rem' }}>
                    <span style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--accent-secondary)', fontFamily: 'var(--font-display)' }}>
                      {t.year}
                    </span>
                    <strong style={{ color: '#fff' }}>{t.title}</strong>
                  </div>
                  <p style={{ fontSize: '0.95rem', lineHeight: '1.6' }}>{t.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* 4. Core Values Section */}
        <section style={{ borderTop: '1px solid var(--border-color)', paddingTop: '5rem' }}>
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <h2 style={{ fontSize: '2rem', marginBottom: '0.75rem' }}>Bizning Ish Prinsiplarimiz</h2>
            <p style={{ color: 'var(--text-secondary)' }}>Har bir talaba muvaffaqiyati ortida turuvchi qadriyatlarimiz.</p>
          </div>

          <div className="grid-3">
            
            <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'center', textAlign: 'center' }}>
              <div style={{ backgroundColor: 'rgba(139, 92, 246, 0.1)', padding: '1rem', borderRadius: '12px', color: 'var(--accent-primary)' }}>
                <Target size={32} />
              </div>
              <h3 style={{ fontSize: '1.25rem' }}>Tizimlilik</h3>
              <p style={{ fontSize: '0.9rem' }}>
                Bizda tasodifiy darslar yoki rejasiz o'qish yo'q. Har bir talabaning 60 kunlik o'quv dasturi daqiqasigacha tizimlashtirilgan.
              </p>
            </div>

            <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'center', textAlign: 'center' }}>
              <div style={{ backgroundColor: 'rgba(6, 182, 212, 0.1)', padding: '1rem', borderRadius: '12px', color: 'var(--accent-secondary)' }}>
                <Compass size={32} />
              </div>
              <h3 style={{ fontSize: '1.25rem' }}>Shaffoflik</h3>
              <p style={{ fontSize: '0.9rem' }}>
                Haqiqiy diagnostika va real ball bahosi. Biz talabani aldamaymiz va uning xatolarini boricha aytib, to'g'ri yo'l ko'rsatamiz.
              </p>
            </div>

            <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'center', textAlign: 'center' }}>
              <div style={{ backgroundColor: 'rgba(16, 185, 129, 0.1)', padding: '1rem', borderRadius: '12px', color: 'var(--accent-success)' }}>
                <Star size={32} />
              </div>
              <h3 style={{ fontSize: '1.25rem' }}>Natijaviylik</h3>
              <p style={{ fontSize: '0.9rem' }}>
                Biz shunchaki vaqt o'tkazish uchun dars o'tmaymiz. Har bir darsimiz va vazifamiz talabaning maqsadli balliga xizmat qiladi.
              </p>
            </div>

          </div>
        </section>

      </div>
    </div>
  );
}
