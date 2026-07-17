'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Calendar, ArrowRight, ShieldCheck, Sparkles, BookOpen, Clock, Users } from 'lucide-react';
import Link from 'next/link';

const pricingTiers = [
  {
    name: 'WRITING MASTERCLASS',
    desc: 'Faqatgina Writing bo\'limidan qiynalayotgan va ballini 7.5+ gacha ko\'tarmoqchi bo\'lganlar uchun maxsus kurs.',
    price: '$79',
    period: 'kurs uchun',
    badge: 'Intensiv Fokus',
    badgeColor: 'badge-cyan',
    target: 'Joriy darajasi 6.0/6.5 bo\'lib, Writing tufayli past ball olayotganlar',
    duration: '4 hafta (Intensiv)',
    features: [
      '12 ta video-dars (Task 1 & Task 2 to\'liq tahlili)',
      'Haftada 3 ta Writing inshoni mentor tomonidan audio tahlil bilan tekshirilishi',
      'IELTS Writing 7.5+ uchun shablonlar va lug\'atlar to\'plami',
      '24/7 savol-javob guruhiga kirish',
      'Platformada shaxsiy profil va topshiriqlar tarixi'
    ],
    cta: 'Joyni band qilish (15 ta joy)',
    href: '/contact?tier=writing'
  },
  {
    name: '1-ON-1 PREMIUM MENTORSHIP',
    desc: 'Faridabonu Husanboyeva bilan to\'g\'ridan-to\'g\'ri individual ishlash va barcha bo\'limlarni IELTS 7.5+ darajasiga ko\'tarish dasturi.',
    price: '$249',
    period: 'oyiga',
    badge: 'Tavsiya Etiladi 🌟',
    badgeColor: '', // primary color border/glow
    target: 'Nufuzli OTMlarga grant yutishni maqsad qilgan va individual nazoratni xohlaydiganlar',
    duration: '8 hafta',
    features: [
      'Shaxsiy chat va har haftalik 1-on-1 Zoom konsultatsiya (Faridabonu bilan)',
      'Har kuni Writing tekshiruv va Speaking intervyulari (1-on-1 simulyatsiya)',
      'Maxsus SaaS platforma orqali barcha xatolaringizning statistik tahlili',
      'Barcha darslik va pullik resurslarga bepul umrbod kirish',
      'Natija Kafolati: Ball chiqmasa 100% pulni qaytarish kafolati'
    ],
    cta: 'Suhbatga yozilish',
    href: '/contact?tier=mentorship',
    popular: true
  },
  {
    name: 'SPEAKING ACCELERATOR',
    desc: 'Speaking bo\'limida qo\'rquvni yengish, ravon gapirish va 8.5 darajaga erishish uchun speaking-kohorta.',
    price: '$89',
    period: 'kurs uchun',
    badge: 'Speaking Kohorta',
    badgeColor: 'badge-green',
    target: 'Fikrni ifodalashda qiynaladigan yoki talaffuz ustida ishlamoqchi bo\'lganlar',
    duration: '6 hafta',
    features: [
      'Har kuni Speaking Mock imtihonlari (Faridabonu va yuqori balli o\'quvchilar bilan)',
      '8.5 darajadagi idiomatic expressions va collocation bazasi',
      'Pronunciation va Accent reduction maxsus darslari',
      'Guruhdagi jonli debatlar va real imtihon simulyatsiyasi',
      'Shaxsiy xatolar bo\'yicha yakuniy hisobot (feedback report)'
    ],
    cta: 'Kohortaga qo\'shilish',
    href: '/contact?tier=speaking'
  }
];

const syllabusWeeks = [
  {
    week: 'Hafta 1',
    title: 'Poydevor va IELTS Mantiqi',
    desc: 'IELTS imtihoni strukturasini tushunish, har bir bo\'limning baholash mezonlari (criteria) tahlili va shaxsiy xatolar kartasini shakllantirish.'
  },
  {
    week: 'Hafta 2',
    title: 'Listening & Reading Taktikalari',
    desc: 'Ko\'p uchraydigan tuzoqlarni aniqlash, vaqtni to\'g\'ri taqsimlash, True/False/Not Given va Multiple Choice savollarida 100% aniqlikka erishish.'
  },
  {
    week: 'Hafta 3',
    title: 'Writing Task 1 & 2 Masterclass',
    desc: 'Akademik insho yozish qoidalari, Introduction va Overview yozish formulalari, argumentlarni rivojlantirish va mantiqiy bog\'liqlik.'
  },
  {
    week: 'Hafta 4',
    title: 'Speaking Part 1, 2 va 3 Simulyatsiyalari',
    desc: 'Imtihon berish vaqtidagi stressni yengish, murakkab savollarga sekundlar ichida strukturali javob tayyorlash strategiyasi.'
  }
];

export default function Courses() {
  const [openSyllabus, setOpenSyllabus] = useState<number | null>(null);

  const toggleSyllabus = (idx: number) => {
    setOpenSyllabus(prev => (prev === idx ? null : idx));
  };

  return (
    <div style={{ position: 'relative', overflow: 'hidden', padding: '4rem 0' }}>
      
      {/* Decorative Glows */}
      <div className="glow-blur" style={{ top: '10%', right: '10%' }}></div>
      <div className="glow-blur glow-blur-cyan" style={{ bottom: '30%', left: '5%' }}></div>

      <div className="container" style={{ position: 'relative', zIndex: 5 }}>
        
        {/* Page Header */}
        <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
          <div className="badge" style={{ marginBottom: '1rem' }}>Kurslarimiz va Mentorlik</div>
          <h1 style={{ fontSize: 'clamp(2rem, 5vw, 3rem)' }}>IELTS Dasturlarimiz</h1>
          <p style={{ maxWidth: '600px', margin: '0 auto', marginTop: '1rem' }}>
            Darajangiz va maqsadingizga mos keladigan o'quv dasturini tanlang. Bizning SaaS formatidagi o'quv tizimimiz va mentor nazorati orqali muvaffaqiyatga tezkor va tizimli erishing.
          </p>
        </div>

        {/* 1. Pricing Grid */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', 
          gap: '2.5rem',
          marginBottom: '6rem'
        }}>
          {pricingTiers.map((tier) => (
            <div
              key={tier.name}
              className="glass-card"
              style={{
                display: 'flex',
                flexDirection: 'column',
                border: tier.popular ? '1px solid var(--accent-primary)' : '1px solid var(--border-color)',
                boxShadow: tier.popular ? '0 15px 35px rgba(139, 92, 246, 0.2)' : 'none',
                position: 'relative',
                background: tier.popular ? 'rgba(15, 20, 32, 0.8)' : 'var(--bg-secondary)',
                padding: '2.5rem 2rem',
                borderRadius: '20px'
              }}
            >
              {/* Popular indicator badge */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <span className={`badge ${tier.badgeColor || ''}`} style={{ 
                  backgroundColor: tier.popular ? 'var(--accent-primary)' : '',
                  color: tier.popular ? '#fff' : '',
                  border: tier.popular ? 'none' : ''
                }}>
                  {tier.badge}
                </span>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>⏱️ {tier.duration}</span>
              </div>

              <h2 style={{ fontSize: '1.4rem', fontWeight: 700, marginBottom: '0.75rem', fontFamily: 'var(--font-display)' }}>
                {tier.name}
              </h2>
              
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '1.5rem', minHeight: '60px' }}>
                {tier.desc}
              </p>

              {/* Price Tag */}
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.5rem', marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1.5rem' }}>
                <span style={{ fontSize: '3rem', fontWeight: 800, color: '#fff', fontFamily: 'var(--font-display)' }}>
                  {tier.price}
                </span>
                <span style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>/ {tier.period}</span>
              </div>

              {/* Target info */}
              <div style={{ marginBottom: '1.5rem', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                <strong>Kim uchun:</strong> {tier.target}
              </div>

              {/* Bullet Features */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '2.5rem', flexGrow: 1 }}>
                {tier.features.map((f, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontSize: '0.9rem' }}>
                    <Check size={16} style={{ color: 'var(--accent-success)', marginTop: '0.15rem', flexShrink: 0 }} />
                    <span>{f}</span>
                  </div>
                ))}
              </div>

              {/* CTA link */}
              <Link href={tier.href} className={`btn ${tier.popular ? 'btn-primary' : 'btn-secondary'}`} style={{ width: '100%' }}>
                {tier.cta}
              </Link>
            </div>
          ))}
        </div>

        {/* 2. Syllabus Accordion Section */}
        <section style={{ marginBottom: '6rem' }}>
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2 style={{ fontSize: '2rem', marginBottom: '0.75rem' }}>Haftalik O'quv Rejasi (Syllabus)</h2>
            <p style={{ color: 'var(--text-secondary)' }}>Mentorlik dasturi davomida nimalarni o'rganishingiz va o'zlashtirishingiz haqida batafsil reja.</p>
          </div>

          <div style={{ maxWidth: '750px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {syllabusWeeks.map((s, idx) => (
              <div
                key={idx}
                className="glass-card"
                style={{
                  padding: '1.25rem 1.75rem',
                  cursor: 'pointer',
                  backgroundColor: openSyllabus === idx ? 'var(--bg-tertiary)' : 'var(--bg-secondary)',
                  border: openSyllabus === idx ? '1px solid rgba(139, 92, 246, 0.3)' : '1px solid var(--border-color)',
                  borderRadius: '12px'
                }}
                onClick={() => toggleSyllabus(idx)}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.9rem', color: 'var(--accent-secondary)', fontWeight: 700, fontFamily: 'var(--font-mono)' }}>
                      {s.week}
                    </span>
                    <h3 style={{ fontSize: '1.15rem' }}>{s.title}</h3>
                  </div>
                  <span>{openSyllabus === idx ? '−' : '+'}</span>
                </div>

                {openSyllabus === idx && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    style={{ marginTop: '0.75rem', fontSize: '0.95rem', color: 'var(--text-secondary)', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '0.75rem' }}
                  >
                    {s.desc}
                  </motion.div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* 3. What's Included Grid Section */}
        <section style={{ borderTop: '1px solid var(--border-color)', paddingTop: '5rem' }}>
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <h2 style={{ fontSize: '2rem', marginBottom: '0.75rem' }}>Platformamizga Nimalar Kiritilgan?</h2>
            <p style={{ color: 'var(--text-secondary)' }}>Mentorlik dasturlarimizning har birida taqdim etiladigan tizimli qulayliklar.</p>
          </div>

          <div className="grid-4">
            
            <div className="glass-card" style={{ padding: '1.5rem', textAlign: 'center' }}>
              <div style={{ color: 'var(--accent-primary)', marginBottom: '1rem', display: 'flex', justifyContent: 'center' }}>
                <BookOpen size={32} />
              </div>
              <h4 style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>Dashboardga Kirish</h4>
              <p style={{ fontSize: '0.85rem' }}>Barcha video-darslar, materiallar va shaxsiy rejangizni kuzatish uchun maxsus platforma.</p>
            </div>

            <div className="glass-card" style={{ padding: '1.5rem', textAlign: 'center' }}>
              <div style={{ color: 'var(--accent-secondary)', marginBottom: '1rem', display: 'flex', justifyContent: 'center' }}>
                <Clock size={32} />
              </div>
              <h4 style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>24/7 Shaxsiy Feedback</h4>
              <p style={{ fontSize: '0.85rem' }}>Topshiriqlaringiz va Writing insholaringiz 24 soat ichida batafsil audiotahlil bilan tekshiriladi.</p>
            </div>

            <div className="glass-card" style={{ padding: '1.5rem', textAlign: 'center' }}>
              <div style={{ color: 'var(--accent-success)', marginBottom: '1rem', display: 'flex', justifyContent: 'center' }}>
                <Users size={32} />
              </div>
              <h4 style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>Yopiq Telegram Guruh</h4>
              <p style={{ fontSize: '0.85rem' }}>Faqat IELTS 7.5+ ballni maqsad qilgan intiluvchan o'quvchilar va mentor hamjamiyati.</p>
            </div>

            <div className="glass-card" style={{ padding: '1.5rem', textAlign: 'center' }}>
              <div style={{ color: '#a78bfa', marginBottom: '1rem', display: 'flex', justifyContent: 'center' }}>
                <ShieldCheck size={32} />
              </div>
              <h4 style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>Haftalik Mock Testlar</h4>
              <p style={{ fontSize: '0.85rem' }}>Har yakshanba kuni real imtihon sharoitida o'tkaziladigan mock test tizimi.</p>
            </div>

          </div>
        </section>

      </div>
    </div>
  );
}
