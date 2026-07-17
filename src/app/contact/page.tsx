'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, CheckCircle2, ChevronRight, ChevronLeft, Calendar, Mail, Clock, MessageSquare } from 'lucide-react';

function ContactForm() {
  const searchParams = useSearchParams();
  const initialTier = searchParams.get('tier') || '';

  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    fullName: '',
    telegram: '',
    phone: '',
    currentScore: 'Darajamni bilmayman',
    targetScore: 'IELTS 7.5',
    struggles: [] as string[],
    selectedTier: initialTier || 'mentorship'
  });

  const [submitted, setSubmitted] = useState(false);

  // Set selected tier from URL query parameters if present
  useEffect(() => {
    if (initialTier) {
      setFormData(prev => ({
        ...prev,
        selectedTier: initialTier
      }));
    }
  }, [initialTier]);

  const struggleOptions = [
    'Writing bo\'yicha g\'oyalar va struktura yetishmasligi',
    'Speakingda gapirishga ikkilanish va so\'z boyligi kamligi',
    'Reading va Listeningda vaqt yetishmasligi',
    'Umuman IELTS bo\'yicha tayyorlanish rejam yo\'qligi'
  ];

  const handleTextChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleStruggleToggle = (option: string) => {
    setFormData(prev => {
      const alreadySelected = prev.struggles.includes(option);
      if (alreadySelected) {
        return { ...prev, struggles: prev.struggles.filter(s => s !== option) };
      } else {
        return { ...prev, struggles: [...prev.struggles, option] };
      }
    });
  };

  const nextStep = () => {
    if (step < 3) setStep(prev => prev + 1);
  };

  const prevStep = () => {
    if (step > 1) setStep(prev => prev - 1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    console.log('Sending Form Data:', formData);
    setSubmitted(true);
  };

  // Progress percentage calculation
  const progressPercent = Math.round((step / 3) * 100);

  return (
    <div style={{ position: 'relative', overflow: 'hidden', padding: '4rem 0' }}>
      
      {/* Background neon glows */}
      <div className="glow-blur" style={{ top: '15%', left: '0' }}></div>
      <div className="glow-blur glow-blur-cyan" style={{ bottom: '20%', right: '0' }}></div>

      <div className="container" style={{ position: 'relative', zIndex: 5 }}>
        
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h1 style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', marginBottom: '1rem' }}>Konsultatsiyaga Arizalar</h1>
          <p style={{ maxWidth: '600px', margin: '0 auto', fontSize: '1.05rem' }}>
            Bepul IELTS Diagnostika Konsultatsiyasiga ariza topshiring. 15 daqiqalik jonli Zoom konsultatsiyada muammolaringizni aniqlaymiz va shaxsiy reja tuzamiz.
          </p>
        </div>

        <div className="grid-2">
          
          {/* Diagnostic Form Container */}
          <div className="glass-card" style={{ padding: '2.5rem 2rem', background: 'rgba(15, 20, 32, 0.7)' }}>
            
            {!submitted ? (
              <form onSubmit={handleSubmit}>
                {/* Progress bar */}
                <div style={{ marginBottom: '2.5rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
                    <span>Qadam {step} of 3</span>
                    <span>{progressPercent}% bajarildi</span>
                  </div>
                  <div style={{ width: '100%', height: '4px', backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: '2px', overflow: 'hidden' }}>
                    <motion.div 
                      animate={{ width: `${progressPercent}%` }}
                      transition={{ duration: 0.3 }}
                      style={{ height: '100%', backgroundColor: 'var(--accent-primary)' }}
                    />
                  </div>
                </div>

                {/* Steps Animation wrapper */}
                <AnimatePresence mode="wait">
                  {step === 1 && (
                    <motion.div
                      key="step1"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.2 }}
                    >
                      <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', color: '#fff' }}>1. Biz siz bilan qanday bog'lanamiz?</h3>
                      
                      <div className="form-group">
                        <label className="form-label">To'liq ism-sharifingiz</label>
                        <input
                          type="text"
                          required
                          name="fullName"
                          value={formData.fullName}
                          onChange={handleTextChange}
                          placeholder="Masalan: Sardorbek Alimov"
                          className="form-control"
                        />
                      </div>

                      <div className="form-group">
                        <label className="form-label">Telegram username</label>
                        <input
                          type="text"
                          required
                          name="telegram"
                          value={formData.telegram}
                          onChange={handleTextChange}
                          placeholder="Masalan: @sardor_ielts"
                          className="form-control"
                        />
                      </div>

                      <div className="form-group">
                        <label className="form-label">Telefon raqamingiz</label>
                        <input
                          type="tel"
                          required
                          name="phone"
                          value={formData.phone}
                          onChange={handleTextChange}
                          placeholder="Masalan: +998901234567"
                          className="form-control"
                        />
                      </div>
                    </motion.div>
                  )}

                  {step === 2 && (
                    <motion.div
                      key="step2"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.2 }}
                    >
                      <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', color: '#fff' }}>2. Daraja va Maqsad</h3>
                      
                      <div className="form-group">
                        <label className="form-label">Amaldagi IELTS darajangiz</label>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                          {['Darajamni bilmayman', 'IELTS 5.0 - 5.5', 'IELTS 6.0 - 6.5', 'IELTS 7.0+'].map((opt) => (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => handleSelectChange('currentScore', opt)}
                              style={{
                                padding: '0.8rem',
                                fontSize: '0.9rem',
                                borderRadius: '8px',
                                border: '1px solid',
                                cursor: 'pointer',
                                transition: 'all 0.2s',
                                backgroundColor: formData.currentScore === opt ? 'rgba(139, 92, 246, 0.1)' : 'var(--bg-tertiary)',
                                borderColor: formData.currentScore === opt ? 'var(--accent-primary)' : 'var(--border-color)',
                                color: formData.currentScore === opt ? '#fff' : 'var(--text-secondary)',
                                fontWeight: formData.currentScore === opt ? 600 : 400
                              }}
                            >
                              {opt}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="form-group" style={{ marginTop: '1.5rem' }}>
                        <label className="form-label">Maqsadli ballingiz</label>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                          {['IELTS 7.0', 'IELTS 7.5', 'IELTS 8.0', 'IELTS 8.5+'].map((opt) => (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => handleSelectChange('targetScore', opt)}
                              style={{
                                padding: '0.8rem',
                                fontSize: '0.9rem',
                                borderRadius: '8px',
                                border: '1px solid',
                                cursor: 'pointer',
                                transition: 'all 0.2s',
                                backgroundColor: formData.targetScore === opt ? 'rgba(6, 182, 212, 0.1)' : 'var(--bg-tertiary)',
                                borderColor: formData.targetScore === opt ? 'var(--accent-secondary)' : 'var(--border-color)',
                                color: formData.targetScore === opt ? '#fff' : 'var(--text-secondary)',
                                fontWeight: formData.targetScore === opt ? 600 : 400
                              }}
                            >
                              {opt}
                            </button>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {step === 3 && (
                    <motion.div
                      key="step3"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.2 }}
                    >
                      <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', color: '#fff' }}>3. To'siqlar va Kurs tanlash</h3>
                      
                      <div className="form-group">
                        <label className="form-label">Sizni yuqori ball olishdan nima to'sib turibdi? (Ko'p tanlovli)</label>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                          {struggleOptions.map((opt) => {
                            const isSelected = formData.struggles.includes(opt);
                            return (
                              <button
                                key={opt}
                                type="button"
                                onClick={() => handleStruggleToggle(opt)}
                                style={{
                                  padding: '0.8rem 1rem',
                                  textAlign: 'left',
                                  fontSize: '0.9rem',
                                  borderRadius: '8px',
                                  border: '1px solid',
                                  cursor: 'pointer',
                                  transition: 'all 0.2s',
                                  backgroundColor: isSelected ? 'rgba(16, 185, 129, 0.05)' : 'var(--bg-tertiary)',
                                  borderColor: isSelected ? 'var(--accent-success)' : 'var(--border-color)',
                                  color: isSelected ? '#fff' : 'var(--text-secondary)',
                                  display: 'flex',
                                  justifyContent: 'space-between',
                                  alignItems: 'center'
                                }}
                              >
                                <span>{opt}</span>
                                {isSelected && <span style={{ color: 'var(--accent-success)', fontWeight: 'bold' }}>✓</span>}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div className="form-group" style={{ marginTop: '1.5rem' }}>
                        <label className="form-label">Tanlamoqchi bo'lgan o'quv dasturingiz</label>
                        <select 
                          className="form-control" 
                          value={formData.selectedTier}
                          onChange={(e) => handleSelectChange('selectedTier', e.target.value)}
                        >
                          <option value="writing">Writing Masterclass</option>
                          <option value="mentorship">1-on-1 Premium Mentorship</option>
                          <option value="speaking">Speaking Accelerator</option>
                        </select>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Form Buttons */}
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '2.5rem', borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem' }}>
                  {step > 1 ? (
                    <button 
                      type="button" 
                      onClick={prevStep} 
                      className="btn btn-secondary"
                      style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}
                    >
                      <ChevronLeft size={16} /> Ortga
                    </button>
                  ) : (
                    <div></div>
                  )}

                  {step < 3 ? (
                    <button 
                      type="button" 
                      onClick={nextStep} 
                      className="btn btn-primary"
                      style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}
                    >
                      Keyingi <ChevronRight size={16} />
                    </button>
                  ) : (
                    <button 
                      type="submit" 
                      className="btn btn-primary"
                      style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'var(--accent-success)' }}
                    >
                      Arizani Jo'natish <Send size={16} />
                    </button>
                  )}
                </div>

              </form>
            ) : (
              <div style={{ textAlign: 'center', padding: '2rem 1rem' }}>
                <div style={{ color: 'var(--accent-success)', display: 'flex', justifyContent: 'center', marginBottom: '1.5rem' }}>
                  <CheckCircle2 size={64} />
                </div>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: '#fff' }}>Arizangiz qabul qilindi!</h3>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem', lineHeight: '1.6' }}>
                  Rahmat, {formData.fullName}. Ma'lumotlaringiz shaxsan Faridabonu Husanboyevaga yetkazildi. 12 soat ichida siz bilan bepul diagnostika konsultatsiyasini belgilash uchun Telegram ({formData.telegram}) orqali bog'lanamiz.
                </p>
                <button onClick={() => { setSubmitted(false); setStep(1); }} className="btn btn-secondary">
                  Yangi ariza topshirish
                </button>
              </div>
            )}

          </div>

          {/* Contact Details Right Column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', justifyContent: 'center' }}>
            
            <div>
              <span className="badge badge-green" style={{ marginBottom: '1rem' }}>Aloqa kanallari</span>
              <h2 style={{ fontSize: '2rem', marginBottom: '1rem', fontFamily: 'var(--font-display)' }}>Biz bilan bevosita bog'laning</h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem' }}>
                Formani to'ldirishga vaqtingiz yo'qmi? Quyidagi rasmiy kanallarimiz orqali to'g'ridan-to'g'ri bog'lanishingiz mumkin.
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              
              <div className="glass-card" style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', padding: '1.25rem' }}>
                <div style={{ backgroundColor: 'rgba(139, 92, 246, 0.1)', padding: '0.75rem', borderRadius: '10px', color: 'var(--accent-primary)' }}>
                  <MessageSquare size={24} />
                </div>
                <div>
                  <h4 style={{ color: '#fff', fontSize: '1.05rem', marginBottom: '0.15rem' }}>Telegram Shaxsiy</h4>
                  <a href="https://t.me/your_personal_telegram_username" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent-primary)', fontWeight: 500, fontSize: '0.9rem' }}>
                    @Faridabonu_Mentor
                  </a>
                </div>
              </div>

              <div className="glass-card" style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', padding: '1.25rem' }}>
                <div style={{ backgroundColor: 'rgba(6, 182, 212, 0.1)', padding: '0.75rem', borderRadius: '10px', color: 'var(--accent-secondary)' }}>
                  <Send size={24} />
                </div>
                <div>
                  <h4 style={{ color: '#fff', fontSize: '1.05rem', marginBottom: '0.15rem' }}>Telegram Kanal</h4>
                  <a href="https://t.me/your_telegram_channel_username" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent-secondary)', fontWeight: 500, fontSize: '0.9rem' }}>
                    @IELTS_Faridabonu
                  </a>
                </div>
              </div>

              <div className="glass-card" style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', padding: '1.25rem' }}>
                <div style={{ backgroundColor: 'rgba(16, 185, 129, 0.1)', padding: '0.75rem', borderRadius: '10px', color: 'var(--accent-success)' }}>
                  <Mail size={24} />
                </div>
                <div>
                  <h4 style={{ color: '#fff', fontSize: '1.05rem', marginBottom: '0.15rem' }}>Elektron Pochta</h4>
                  <a href="mailto:mentor@faridabonu.uz" style={{ color: 'var(--accent-success)', fontWeight: 500, fontSize: '0.9rem' }}>
                    mentor@faridabonu.uz
                  </a>
                </div>
              </div>

              <div className="glass-card" style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', padding: '1.25rem' }}>
                <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.03)', padding: '0.75rem', borderRadius: '10px', color: 'var(--text-secondary)' }}>
                  <Clock size={24} />
                </div>
                <div>
                  <h4 style={{ color: '#fff', fontSize: '1.05rem', marginBottom: '0.15rem' }}>Ish Vaqtlarimiz</h4>
                  <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                    Dushanba - Shanba, 10:00 dan 20:00 gacha
                  </span>
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>
    </div>
  );
}

export default function Contact() {
  return (
    <Suspense fallback={<div className="container" style={{ padding: '8rem 0', textAlign: 'center', color: 'var(--text-secondary)' }}>Yuklanmoqda...</div>}>
      <ContactForm />
    </Suspense>
  );
}
