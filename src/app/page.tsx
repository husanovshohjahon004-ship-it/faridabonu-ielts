'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  ArrowRight, Check, Award, Users, Calendar, ShieldCheck, 
  ChevronDown, MessageSquare, Play, Sparkles, BookOpen, Clock 
} from 'lucide-react';
import FloatingCertificates from '@/components/FloatingCertificates';

gsap.registerPlugin(ScrollTrigger);

// Mock testimonials
const testimonials = [
  {
    name: "Shahzoda Alimova",
    role: "Talaba",
    beforeScore: "6.0",
    afterScore: "7.5",
    accent: "Writing 7.5",
    text: "Faridabonu opaning kurslariga kelishdan oldin Writing ballim 6.0 dan yuqoriga chiqmas edi. Ularning shaxsiy feedbacklari va har bir xatoni audio tahlil orqali ko'rsatib berishlari menga 1 oyda Writing ballimni 7.5 ga chiqarishimga yordam berdi. Katta rahmat!"
  },
  {
    name: "Diyorbek To'rayev",
    role: "Talaba",
    beforeScore: "6.5",
    afterScore: "8.0",
    accent: "Speaking 8.5",
    text: "Speaking bo'yicha 8.0 ball olishimni tasavvur ham qilmagandim. Darslardagi real simulyatsiyalar va mentorning gapirish vaqtidagi xatolarni to'g'rilab beruvchi mini-texnikalari imtihonda o'zimga bo'lgan ishonchni 2 barobar oshirdi."
  },
  {
    name: "Mohira Yo'ldosheva",
    role: "Universitet talabasi",
    beforeScore: "5.5",
    afterScore: "7.5",
    accent: "Overall 7.5",
    text: "Tizimli dars rejalari va shaxsiy mentor nazorati orqali atigi 60 kunda maqsadli ballimga yetdim. Har kunlik vazifalarni bajarish va ularning tahlili platformada juda qulay tarzda yo'lga qo'yilgan."
  }
];

export default function Home() {
  // Stats counter count-up state
  const [stats, setStats] = useState({ mentorScore: 0, students: 0, experience: 0, feedback: 0 });
  
  // Interactive IELTS Calculator state
  const [calcScores, setCalcScores] = useState({ listening: 6.5, reading: 6.5, writing: 6.0, speaking: 6.0 });
  const [overallScore, setOverallScore] = useState(6.5);
  const [recPlan, setRecPlan] = useState('');

  // Testimonials state
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  // FAQ state
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  // GSAP animation refs
  const dashboardRef = useRef<HTMLDivElement>(null);
  const heroLeftRef = useRef<HTMLDivElement>(null);

  // Stats count-up simulation
  useEffect(() => {
    const duration = 1500;
    const steps = 30;
    const intervalTime = duration / steps;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      setStats({
        mentorScore: parseFloat((Math.min(8.5, (8.5 / steps) * step)).toFixed(1)),
        students: Math.round(Math.min(300, (300 / steps) * step)),
        experience: parseFloat((Math.min(2.0, (2.0 / steps) * step)).toFixed(1)),
        feedback: Math.round(Math.min(100, (100 / steps) * step))
      });

      if (step >= steps) {
        clearInterval(timer);
      }
    }, intervalTime);

    return () => clearInterval(timer);
  }, []);

  // GSAP float dashboard animation
  useEffect(() => {
    if (dashboardRef.current) {
      gsap.to(dashboardRef.current, {
        y: -15,
        duration: 2.5,
        repeat: -1,
        yoyo: true,
        ease: "power1.inOut"
      });
    }
  }, []);

  // GSAP hero text entrance stagger
  useEffect(() => {
    if (heroLeftRef.current) {
      const children = heroLeftRef.current.children;
      gsap.fromTo(children, 
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.15, ease: "power3.out", delay: 0.2 }
      );
    }
  }, []);

  // Update IELTS overall score and study plan recommendation
  useEffect(() => {
    const { listening, reading, writing, speaking } = calcScores;
    const average = (listening + reading + writing + speaking) / 4;
    
    // IELTS rounding rules: round to nearest 0.5
    const rounded = Math.round(average * 2) / 2;
    setOverallScore(rounded);

    // Recommendation logic
    if (rounded < 6.0) {
      setRecPlan('Sizga intensiv grammatika va "IELTS Standart" kohortasi tavsiya etiladi. Davomiyligi: 12 hafta.');
    } else if (rounded >= 6.0 && rounded < 7.5 && writing < 7.0) {
      setRecPlan('Writing darajangizni ko\'tarish uchun "Writing Masterclass" va individual feedback xizmati tavsiya etiladi. Davomiyligi: 6 hafta.');
    } else if (rounded >= 6.0 && rounded < 7.5 && speaking < 7.0) {
      setRecPlan('Speaking ravonligi ustida ishlash uchun "Speaking Accelerator" kohortasi tavsiya etiladi. Davomiyligi: 6 hafta.');
    } else {
      setRecPlan('Siz nufuzli maqsadlarga tayyorsiz. "1-on-1 Premium Mentorship" orqali ballingizni 8.0+ darajaga kafolatlang.');
    }
  }, [calcScores]);

  const handleScoreChange = (key: string, val: number) => {
    setCalcScores(prev => ({
      ...prev,
      [key]: parseFloat(val.toFixed(1))
    }));
  };

  const nextTestimonial = () => {
    setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setActiveTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const toggleFaq = (index: number) => {
    setOpenFaq(prev => (prev === index ? null : index));
  };

  return (
    <div style={{ position: 'relative', overflow: 'hidden' }}>
      
      {/* Decorative Glows */}
      <div className="glow-blur" style={{ top: '10%', left: '5%' }}></div>
      <div className="glow-blur glow-blur-cyan" style={{ top: '40%', right: '5%' }}></div>
      <div className="glow-blur" style={{ bottom: '15%', left: '10%' }}></div>

      {/* Floating IELTS Certificates Background */}
      <FloatingCertificates />

      {/* 1. HERO SECTION */}
      <section style={{ padding: '6rem 0 4rem 0', position: 'relative', zIndex: 5 }}>
        <div className="container">
          <div className="grid-2">
            
            {/* Hero Left Content */}
            <div
              ref={heroLeftRef}
              style={{ display: 'flex', flexDirection: 'column' }}
            >
              <div className="badge" style={{ marginBottom: '1.25rem', alignSelf: 'flex-start' }}>
                <Sparkles size={14} style={{ marginRight: '0.5rem', color: '#a78bfa' }} />
                ⚡ INTENSIV IELTS MENTORLIK
              </div>
              <h1 style={{ fontSize: 'clamp(2.25rem, 5vw, 3.5rem)', marginBottom: '1.5rem', lineHeight: '1.15' }}>
                IELTS <span className="text-gradient-purple">8.5</span> natijasiga tasodifan emas, tizimli reja bilan erishing.
              </h1>
              <p style={{ fontSize: '1.1rem', marginBottom: '2.5rem', maxWidth: '520px' }}>
                Mentor Faridabonu Husanboyeva rahbarligidagi SaaS metodologiyasi va shaxsiy yondashuv orqali maqsadli ballingizni 60 kunda kafolatlang. Shunchaki darslar emas, to'liq nazorat va real feedback.
              </p>
              
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginBottom: '2.5rem' }}>
                <Link href="/contact" className="btn btn-primary">
                  Mentorlikni boshlash <ArrowRight size={18} />
                </Link>
                <Link href="/courses" className="btn btn-secondary">
                  Tariflarni ko'rish
                </Link>
              </div>

              {/* Social Proof */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ display: 'flex', marginLeft: '0.25rem' }}>
                  {[1, 2, 3, 4].map((i) => (
                    <div 
                      key={i} 
                      style={{ 
                        width: '36px', height: '36px', borderRadius: '50%', 
                        backgroundColor: 'var(--bg-tertiary)', border: '2px solid var(--bg-primary)',
                        marginLeft: i > 1 ? '-12px' : '0', display: 'inline-block',
                        backgroundSize: 'cover', backgroundImage: `url(https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=100&h=100)`
                      }} 
                    />
                  ))}
                </div>
                <div>
                  <div style={{ color: '#fff', fontWeight: 600, fontSize: '0.95rem' }}>
                    O'zbekiston bo'ylab 300+ muvaffaqiyat
                  </div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                    O'rtacha bitiruvchi natijasi: <strong style={{ color: 'var(--accent-secondary)' }}>7.5 Band</strong>
                  </div>
                </div>
              </div>
            </div>

            {/* Hero Right Visuals (SaaS Dashboard Mockup) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
              style={{ position: 'relative' }}
            >
              <div ref={dashboardRef} className="glass-card" style={{
                background: 'rgba(15, 20, 32, 0.65)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                boxShadow: '0 20px 50px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.05)',
                padding: '1.5rem',
                borderRadius: '20px',
                position: 'relative'
              }}>
                {/* Header elements of Dashboard */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.75rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#ef4444' }}></div>
                    <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#eab308' }}></div>
                    <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#22c55e' }}></div>
                    <span style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', marginLeft: '0.5rem', fontFamily: 'var(--font-mono)' }}>dashboard_v2.ts</span>
                  </div>
                  <div className="badge badge-cyan" style={{ fontSize: '0.65rem' }}>Active Mentorship</div>
                </div>

                {/* Main Stats in Dashboard */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
                  <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid var(--border-color)', borderRadius: '12px', padding: '1rem' }}>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>O'quv rejasini bajarilishi</div>
                    <div style={{ fontSize: '1.5rem', fontWeight: 700, color: '#fff', margin: '0.25rem 0' }}>87.5%</div>
                    <div style={{ width: '100%', height: '6px', backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: '3px', overflow: 'hidden' }}>
                      <div style={{ width: '87.5%', height: '100%', backgroundColor: 'var(--accent-primary)' }}></div>
                    </div>
                  </div>
                  <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid var(--border-color)', borderRadius: '12px', padding: '1rem' }}>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Writing feedback bahosi</div>
                    <div style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--accent-success)', margin: '0.25rem 0' }}>7.5 Band</div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Oxirgi tekshiruv: 2 soat oldin</div>
                  </div>
                </div>

                {/* Progress Timeline graph */}
                <div style={{ background: 'rgba(255,255,255,0.01)', border: '1px solid var(--border-color)', borderRadius: '12px', padding: '1rem' }}>
                  <div style={{ fontSize: '0.85rem', fontWeight: 600, color: '#fff', marginBottom: '1rem', display: 'flex', justifyContent: 'space-between' }}>
                    <span>Mock Test Natijalari (60 Kunlik dinamika)</span>
                    <span style={{ color: 'var(--accent-secondary)' }}>+1.5 Band o'sish</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', height: '100px', padding: '0 0.5rem' }}>
                    {[
                      { l: 'Hafta 1', v: 40, b: '6.0' },
                      { l: 'Hafta 3', v: 55, b: '6.5' },
                      { l: 'Hafta 5', v: 70, b: '7.0' },
                      { l: 'Hafta 8', v: 90, b: '7.5' },
                    ].map((h, i) => (
                      <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem', width: '20%' }}>
                        <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#fff' }}>{h.b}</span>
                        <div style={{ width: '100%', height: `${h.v}px`, background: 'linear-gradient(to top, var(--accent-primary), var(--accent-secondary))', borderRadius: '4px' }}></div>
                        <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{h.l}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Floating Certificate Overlay inside hero */}
                <div className="glass-card" style={{
                  position: 'absolute',
                  bottom: '-30px',
                  right: '-20px',
                  background: 'var(--bg-tertiary)',
                  padding: '0.75rem 1.25rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  borderRadius: '12px',
                  boxShadow: '0 10px 25px rgba(0,0,0,0.3)',
                  border: '1px solid rgba(255, 255, 255, 0.1)'
                }}>
                  <div style={{ backgroundColor: 'rgba(16, 185, 129, 0.1)', padding: '0.5rem', borderRadius: '8px' }}>
                    <Award style={{ color: 'var(--accent-success)' }} size={20} />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>Mentor Shaxsiy Natijasi</div>
                    <div style={{ fontSize: '0.95rem', fontWeight: 700, color: '#fff' }}>IELTS Band 8.5</div>
                  </div>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* 2. STATS GRID SECTION */}
      <section style={{ padding: '3rem 0', borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)', backgroundColor: 'rgba(255,255,255,0.01)' }}>
        <div className="container">
          <div className="grid-4">
            
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '2.5rem', fontWeight: 800, color: '#fff', fontFamily: 'var(--font-display)' }}>
                {stats.mentorScore}
              </div>
              <h3 style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--accent-primary)', marginBottom: '0.25rem' }}>Mentor Shaxsiy Balli</h3>
              <p style={{ fontSize: '0.85rem' }}>Speaking 8.5 va Writing 7.5 bilan yuksak natija tajribasi</p>
            </div>

            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '2.5rem', fontWeight: 800, color: '#fff', fontFamily: 'var(--font-display)' }}>
                {stats.students}+
              </div>
              <h3 style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--accent-secondary)', marginBottom: '0.25rem' }}>Muvaffaqiyatli Bitiruvchilar</h3>
              <p style={{ fontSize: '0.85rem' }}>Nufuzli universitetlarga qabul qilingan talabalar</p>
            </div>

            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '2.5rem', fontWeight: 800, color: '#fff', fontFamily: 'var(--font-display)' }}>
                {stats.experience} Yil
              </div>
              <h3 style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--accent-success)', marginBottom: '0.25rem' }}>Uzluksiz Tajriba</h3>
              <p style={{ fontSize: '0.85rem' }}>Har bir talabaning xatolari ustida individual ishlash tizimi</p>
            </div>

            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '2.5rem', fontWeight: 800, color: '#fff', fontFamily: 'var(--font-display)' }}>
                {stats.feedback}%
              </div>
              <h3 style={{ fontSize: '0.95rem', fontWeight: 600, color: '#a78bfa', marginBottom: '0.25rem' }}>Shaxsiy Feedback</h3>
              <p style={{ fontSize: '0.85rem' }}>Har bir Speaking va Writing vazifasi mentordan shaxsiy tahlil</p>
            </div>

          </div>
        </div>
      </section>

      {/* 3. CORE METHODOLOGY SECTION */}
      <section style={{ padding: '6rem 0' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <div className="badge badge-cyan" style={{ marginBottom: '1rem' }}>Qanday ishlaymiz?</div>
            <h2 style={{ fontSize: '2.25rem', marginBottom: '1rem' }}>IELTS tayyorlanishni raqamlashtirdik va tizimlashtirdik</h2>
            <p style={{ maxWidth: '600px', margin: '0 auto', fontSize: '1.05rem' }}>
              Oddiy, eskirgan dars metodlaridan charchadingizmi? Bizning uch bosqichli SaaS yondashuvimiz sizga rejalashtirish, dars olish va shaxsiy feedback tizimini taklif etadi.
            </p>
          </div>

          <div className="grid-3">
            
            <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ fontSize: '2rem', fontWeight: 800, color: 'rgba(255,255,255,0.05)', fontFamily: 'var(--font-mono)' }}>01</div>
              <h3 style={{ fontSize: '1.25rem' }}>Diagnostic & Gap Analysis</h3>
              <p style={{ fontSize: '0.95rem' }}>
                Birinchi kunda sizning aniq darajangiz, kuchli va kuchsiz tomonlaringiz diagnostika testlar orqali aniqlanadi va shaxsiy xatolar xaritasi tuziladi.
              </p>
            </div>

            <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem', borderColor: 'var(--accent-primary)' }}>
              <div style={{ fontSize: '2rem', fontWeight: 800, color: 'rgba(139, 92, 246, 0.2)', fontFamily: 'var(--font-mono)' }}>02</div>
              <h3 style={{ fontSize: '1.25rem' }}>Personalized Roadmap</h3>
              <p style={{ fontSize: '0.95rem' }}>
                Sizga moslashtirilgan 8 haftalik shaxsiy o'quv rejasi taqdim etiladi. Qaysi kuni qaysi bo'lim va mavzuni ko'rib chiqishingiz daqiqasigacha rejalashtiriladi.
              </p>
            </div>

            <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ fontSize: '2rem', fontWeight: 800, color: 'rgba(255,255,255,0.05)', fontFamily: 'var(--font-mono)' }}>03</div>
              <h3 style={{ fontSize: '1.25rem' }}>Live Cohorts & Feedback</h3>
              <p style={{ fontSize: '0.95rem' }}>
                Har haftalik jonli darslar, Speaking simulyatsiyalari va 24 soat ichida yuborilgan Writing insholaringizga shaxsan Faridabonudan audio tahlil bilan feedback.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* 4. INTERACTIVE IELTS SCORE CALCULATOR */}
      <section style={{ padding: '6rem 0', backgroundColor: 'var(--bg-secondary)', borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)' }}>
        <div className="container">
          <div className="grid-2">
            
            {/* Calculator Info Left */}
            <div>
              <div className="badge" style={{ marginBottom: '1rem' }}>SaaS Widget</div>
              <h2 style={{ fontSize: '2.25rem', marginBottom: '1.25rem' }}>IELTS Ball va Reja Simulyatori</h2>
              <p style={{ fontSize: '1.05rem', marginBottom: '2rem' }}>
                Har bir bo'lim bo'yicha maqsad qilgan yoki joriy ballaringizni tanlang. Dasturiy hisoblagich sizga jami ballingizni hisoblaydi va shaxsiy tavsiya etilgan dars rejangizni shakllantiradi.
              </p>
              
              <div style={{ background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)', borderRadius: '12px', padding: '1.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem', color: 'var(--accent-secondary)' }}>
                  <Sparkles size={16} />
                  <span style={{ fontWeight: 600, fontSize: '0.9rem', textTransform: 'uppercase' }}>Mentor Tavsiyasi:</span>
                </div>
                <p style={{ color: '#fff', fontSize: '0.95rem', lineHeight: '1.5' }}>
                  {recPlan}
                </p>
              </div>
            </div>

            {/* Calculator Card Right */}
            <div className="glass-card" style={{ background: 'var(--bg-primary)' }}>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', textAlign: 'center', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                <span>Ballarni baholash</span>
                <span className="badge badge-green" style={{ fontSize: '0.7rem' }}>Dynamic Calc</span>
              </h3>

              {/* Sliders Container */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', marginBottom: '2rem' }}>
                {[
                  { name: 'Listening', key: 'listening' },
                  { name: 'Reading', key: 'reading' },
                  { name: 'Writing', key: 'writing' },
                  { name: 'Speaking', key: 'speaking' },
                ].map((s) => (
                  <div key={s.key}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '0.4rem' }}>
                      <span style={{ color: '#fff', fontWeight: 500 }}>{s.name}</span>
                      <strong style={{ color: 'var(--accent-secondary)' }}>{calcScores[s.key as keyof typeof calcScores]}</strong>
                    </div>
                    <input 
                      type="range" 
                      min="4.0" 
                      max="9.0" 
                      step="0.5" 
                      value={calcScores[s.key as keyof typeof calcScores]}
                      onChange={(e) => handleScoreChange(s.key, parseFloat(e.target.value))}
                      style={{
                        width: '100%',
                        accentColor: 'var(--accent-primary)',
                        background: 'rgba(255,255,255,0.05)',
                        height: '6px',
                        borderRadius: '3px',
                        outline: 'none'
                      }}
                    />
                  </div>
                ))}
              </div>

              {/* Overall Score Box */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem' }}>
                <div>
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Hisoblangan Umumiy Ball:</span>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>*Yaqinlashtirilgan ball tizimi</div>
                </div>
                <div style={{ 
                  backgroundColor: 'rgba(16, 185, 129, 0.1)', 
                  border: '1px solid rgba(16, 185, 129, 0.2)',
                  borderRadius: '12px',
                  padding: '0.5rem 1.5rem',
                  fontSize: '2rem',
                  fontWeight: 800,
                  color: 'var(--accent-success)',
                  fontFamily: 'var(--font-display)',
                  boxShadow: '0 0 15px rgba(16, 185, 129, 0.15)'
                }}>
                  {overallScore}
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 5. PREMIUM TESTIMONIALS */}
      <section style={{ padding: '6rem 0' }}>
        <div className="container" style={{ position: 'relative' }}>
          
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <div className="badge" style={{ marginBottom: '1rem' }}>Mijozlarimiz fikri</div>
            <h2 style={{ fontSize: '2.25rem', marginBottom: '1rem' }}>Sinf xonasidan muvaffaqiyatga</h2>
            <p style={{ maxWidth: '600px', margin: '0 auto' }}>
              Dasturimizda ishtirok etgan yuzlab talabalardan bir nechtasining yutuqlari va samimiy fikrlari bilan tanishing.
            </p>
          </div>

          <div style={{ maxWidth: '800px', margin: '0 auto', position: 'relative', minHeight: '280px' }}>
            
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTestimonial}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="glass-card"
                style={{ position: 'relative', display: 'flex', flexDirection: 'column', gap: '1.5rem', padding: '2.5rem' }}
              >
                {/* testimonial header */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <h3 style={{ fontSize: '1.25rem' }}>{testimonials[activeTestimonial].name}</h3>
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{testimonials[activeTestimonial].role}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <span style={{ textDecoration: 'line-through', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                      {testimonials[activeTestimonial].beforeScore} Band
                    </span>
                    <ArrowRight size={14} style={{ color: 'var(--text-muted)' }} />
                    <span className="badge badge-green" style={{ fontSize: '0.9rem', padding: '0.4rem 0.8rem' }}>
                      {testimonials[activeTestimonial].afterScore} Band
                    </span>
                  </div>
                </div>

                {/* testimonial text */}
                <p style={{ fontSize: '1.05rem', color: '#fff', fontStyle: 'italic', lineHeight: '1.7' }}>
                  "{testimonials[activeTestimonial].text}"
                </p>

                {/* tag accent */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--border-color)', paddingTop: '1.25rem', marginTop: '0.5rem' }}>
                  <span className="badge badge-cyan" style={{ fontSize: '0.7rem' }}>
                    {testimonials[activeTestimonial].accent}
                  </span>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button 
                      onClick={prevTestimonial}
                      style={{ padding: '0.5rem 1rem', background: 'rgba(255,255,255,0.02)', border: '1px solid var(--border-color)', borderRadius: '6px', cursor: 'pointer', color: '#fff' }}
                    >
                      ←
                    </button>
                    <button 
                      onClick={nextTestimonial}
                      style={{ padding: '0.5rem 1rem', background: 'rgba(255,255,255,0.02)', border: '1px solid var(--border-color)', borderRadius: '6px', cursor: 'pointer', color: '#fff' }}
                    >
                      →
                    </button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

          </div>
        </div>
      </section>

      {/* 6. FAQ (ACCORDION) */}
      <section style={{ padding: '6rem 0', backgroundColor: 'var(--bg-secondary)', borderTop: '1px solid var(--border-color)' }}>
        <div className="container">
          
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <h2 style={{ fontSize: '2.25rem', marginBottom: '1rem' }}>Tez-tez so'raladigan savollar</h2>
            <p style={{ maxWidth: '500px', margin: '0 auto' }}>
              Mentorlik dasturi, o'quv yuklamalari va dars shartlari bo'yicha eng muhim savollarga javoblar.
            </p>
          </div>

          <div style={{ maxWidth: '700px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {[
              {
                q: "Bu shunchaki yozib olingan darslar to'plamimi?",
                a: "Yo'q. Bu to'liq mentorlik dasturi. Har bir video darslik amaliy topshiriqlar, shaxsiy feedback va jonli Zoom sessiyalari bilan mustahkamlanadi. Siz mentor bilan to'g'ridan-to'g'ri aloqada bo'lasiz."
              },
              {
                q: "Writing insholarimni kim tekshiradi? Shaxsan Faridabonumi yoki assistentlar?",
                a: "Mentorlik dasturining eng katta ustunligi — barcha Writing vazifalarini shaxsan Faridabonu Husanboyeva (Writing 7.5) o'zi batafsil tekshirib, xatolar ustida audio-tahlil taqdim etadi."
              },
              {
                q: "IELTS darajam 5.5 bo'lsa, 7.5 bandga chiqa olamanmi?",
                a: "Albatta, lekin bu ma'lum muddat va tizimli mehnat talab qiladi. Diagnostika natijasiga ko'ra sizga mos keladigan cohort tanlanadi va haftalik yuklama belgilanadi."
              },
              {
                q: "Platformadan qancha vaqt foydalana olaman?",
                a: "Siz tanlagan tarifga qarab, kurs materiallariga kirish huquqi 6 oydan umrbodgacha taqdim etiladi."
              }
            ].map((f, idx) => (
              <div 
                key={idx} 
                className="glass-card" 
                style={{ 
                  padding: '1.25rem 1.75rem', 
                  cursor: 'pointer', 
                  backgroundColor: openFaq === idx ? 'var(--bg-tertiary)' : 'var(--bg-secondary)',
                  border: openFaq === idx ? '1px solid rgba(139, 92, 246, 0.3)' : '1px solid var(--border-color)',
                  borderRadius: '12px'
                }}
                onClick={() => toggleFaq(idx)}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: '#fff', fontWeight: 600 }}>
                  <span>{f.q}</span>
                  <ChevronDown 
                    size={18} 
                    style={{ 
                      transform: openFaq === idx ? 'rotate(180deg)' : 'rotate(0deg)',
                      transition: 'transform 0.3s',
                      color: 'var(--text-secondary)'
                    }} 
                  />
                </div>
                
                {openFaq === idx && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    style={{ marginTop: '0.75rem', fontSize: '0.95rem', color: 'var(--text-secondary)', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '0.75rem' }}
                  >
                    {f.a}
                  </motion.div>
                )}
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 7. FINAL CTA BANNER */}
      <section style={{ padding: '6rem 0' }}>
        <div className="container">
          <div className="glass-card" style={{
            background: 'linear-gradient(135deg, rgba(15, 20, 32, 0.95) 0%, rgba(139, 92, 246, 0.15) 100%)',
            border: '1px solid rgba(139, 92, 246, 0.25)',
            boxShadow: '0 20px 40px rgba(0,0,0,0.3)',
            padding: '4rem 2rem',
            borderRadius: '24px',
            textAlign: 'center',
            position: 'relative',
            overflow: 'hidden'
          }}>
            <div className="glow-blur" style={{ top: '-100px', right: '-100px', opacity: 0.5 }}></div>

            <div style={{ position: 'relative', zIndex: 5 }}>
              <div className="badge badge-green" style={{ marginBottom: '1.5rem' }}>Natija Kafolati</div>
              <h2 style={{ fontSize: 'clamp(1.75rem, 4vw, 2.5rem)', marginBottom: '1.25rem', maxWidth: '700px', margin: '0 auto 1.25rem auto' }}>
                Orzuingizdagi IELTS balli endi shunchaki va'da emas, kafolatlangan reja!
              </h2>
              <p style={{ fontSize: '1.05rem', marginBottom: '2.5rem', maxWidth: '600px', margin: '0 auto 2.5rem auto' }}>
                Biz bilan tayyorlaning va natijaga erishing. Agar mentorlikdagi barcha topshiriqlarni 100% bajarib, imtihonda maqsadli ballingizni ololmasangiz, biz sizga pullaringizni 100% qaytarib beramiz.
              </p>
              
              <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '1rem' }}>
                <Link href="/contact" className="btn btn-primary" style={{ padding: '0.9rem 2.2rem' }}>
                  Bepul konsultatsiya band qilish 🚀
                </Link>
                <a href="https://t.me/your_telegram_channel_username" target="_blank" rel="noopener noreferrer" className="btn btn-secondary" style={{ padding: '0.9rem 2.2rem' }}>
                  Telegram kanalga ulanish
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
