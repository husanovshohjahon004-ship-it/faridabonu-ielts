'use client';

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Download, ExternalLink, Mail, CheckCircle, Sparkles } from 'lucide-react';

const resourcesData = [
  {
    id: 1,
    title: 'Writing Task 2 — 7.5+ Band Insho Shablonlari (PDF)',
    desc: 'Har qanday mavzudagi insho uchun ishlatish mumkin bo\'lgan universal, yuqori balli kirish va xulosa shablonlari to\'plami.',
    tag: 'Templates',
    badge: 'TEKSHIRILGAN SHABLON',
    price: 'BEPUL',
    actionText: 'Yuklab olish (.pdf)',
    link: '#',
    isExternal: false
  },
  {
    id: 2,
    title: 'IELTS Speaking 8.5 Collocations Guide (E-book)',
    desc: 'Nutqingizni tabiiy, ravon va akademik ko\'rsatish uchun 100 dan ortiq premium idiomatik iboralar va collocations lug\'ati.',
    tag: 'E-books',
    badge: 'E-KITOB',
    price: 'PREMIUM',
    actionText: 'Hozir o\'qish →',
    link: '#',
    isExternal: false
  },
  {
    id: 3,
    title: 'Task 1 Report Writing: 7 xil Grafik Tahlili (Video Dars)',
    desc: 'Bar chart, Line graph, Pie chart va Map savollarini tahlil qilish va yozish bo\'yicha 45 daqiqalik video qo\'llanma.',
    tag: 'Video Guides',
    badge: 'VIDEO DARS',
    price: 'BEPUL',
    actionText: 'Videoni ko\'rish (YouTube)',
    link: 'https://youtube.com',
    isExternal: true
  }
];

export default function Resources() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTag, setSelectedTag] = useState('All');
  
  // Newsletter state
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  // Vocabulary Card Flip state
  const [isFlipped, setIsFlipped] = useState(false);

  const tags = ['All', 'Templates', 'E-books', 'Video Guides'];

  const filteredResources = useMemo(() => {
    return resourcesData.filter(item => {
      const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            item.desc.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesTag = selectedTag === 'All' || item.tag === selectedTag;
      return matchesSearch && matchesTag;
    });
  }, [searchTerm, selectedTag]);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <div style={{ position: 'relative', overflow: 'hidden', padding: '4rem 0' }}>
      
      {/* Glows */}
      <div className="glow-blur" style={{ top: '15%', left: '5%' }}></div>
      <div className="glow-blur glow-blur-cyan" style={{ bottom: '25%', right: '5%' }}></div>

      <div className="container" style={{ position: 'relative', zIndex: 5 }}>
        
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <div className="badge" style={{ marginBottom: '1rem' }}>Resurslar Kutubxonasi</div>
          <h1 style={{ fontSize: 'clamp(2rem, 5vw, 3rem)' }}>Bepul IELTS Resurslari</h1>
          <p style={{ maxWidth: '600px', margin: '0 auto', marginTop: '1rem' }}>
            IELTS topshirishda yordam beradigan eng yaxshi materiallarimiz, video darslar va lug'atlar. Hozirgi darajangizni ko'tarish uchun bepul yuklab oling.
          </p>
        </div>

        {/* Search & Filter Bar */}
        <div style={{
          display: 'flex',
          flexDirection: 'row',
          gap: '1.5rem',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '3rem',
          background: 'var(--bg-secondary)',
          border: '1px solid var(--border-color)',
          padding: '1.25rem 2rem',
          borderRadius: '16px'
        }} className="search-filter-wrapper">
          
          {/* Search Box */}
          <div style={{ position: 'relative', width: '100%', maxWidth: '350px' }}>
            <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input
              type="text"
              placeholder="Resurslarni qidirish..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="form-control"
              style={{ paddingLeft: '2.5rem', margin: 0 }}
            />
          </div>

          {/* Tags */}
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', width: '100%', justifyContent: 'flex-end' }} className="tags-container">
            {tags.map(tag => (
              <button
                key={tag}
                onClick={() => setSelectedTag(tag)}
                style={{
                  padding: '0.4rem 1rem',
                  fontSize: '0.85rem',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  border: '1px solid transparent',
                  backgroundColor: selectedTag === tag ? 'var(--accent-primary)' : 'rgba(255,255,255,0.03)',
                  borderColor: selectedTag === tag ? 'var(--accent-primary)' : 'var(--border-color)',
                  color: '#fff',
                  fontWeight: 500,
                  transition: 'all 0.2s'
                }}
              >
                {tag === 'All' ? 'Barchasi' : tag}
              </button>
            ))}
          </div>

        </div>

        {/* Resources Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '2rem',
          marginBottom: '6rem'
        }}>
          <AnimatePresence mode="popLayout">
            {filteredResources.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="glass-card"
                style={{ display: 'flex', flexDirection: 'column', height: '100%' }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                  <span className="badge badge-green" style={{ fontSize: '0.65rem' }}>{item.badge}</span>
                  <span className="badge badge-cyan" style={{ fontSize: '0.65rem', textTransform: 'none' }}>{item.price}</span>
                </div>
                
                <h3 style={{ fontSize: '1.2rem', marginBottom: '0.75rem', lineHeight: '1.4' }}>{item.title}</h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '1.5rem', flexGrow: 1 }}>
                  {item.desc}
                </p>

                {item.isExternal ? (
                  <a href={item.link} target="_blank" rel="noopener noreferrer" className="btn btn-secondary" style={{ width: '100%', gap: '0.5rem' }}>
                    {item.actionText} <ExternalLink size={16} />
                  </a>
                ) : (
                  <button className="btn btn-primary" style={{ width: '100%', gap: '0.5rem' }} onClick={() => alert('Fayl yuklab olish simulyatsiyasi ishga tushdi!')}>
                    {item.actionText} <Download size={16} />
                  </button>
                )}
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Split Section: Vocabulary Card & Newsletter */}
        <div className="grid-2" style={{ borderTop: '1px solid var(--border-color)', paddingTop: '5rem' }}>
          
          {/* Newsletter Form */}
          <div className="glass-card" style={{ padding: '2.5rem 2rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', color: 'var(--accent-primary)' }}>
              <Mail size={20} />
              <strong style={{ fontSize: '0.95rem', textTransform: 'uppercase' }}>Haftalik Maslahatlar</strong>
            </div>
            <h2 style={{ fontSize: '1.75rem', marginBottom: '0.75rem' }}>IELTS 8.5 sirlarini pochtangizga oling</h2>
            <p style={{ fontSize: '0.95rem', marginBottom: '2rem' }}>
              Har yakshanba kuni Faridabonudan faqat foydali materiallar, yangi insho tahlillari va Speaking bo'yicha maslahatlar yuboriladi. Spam yo'q.
            </p>

            {!subscribed ? (
              <form onSubmit={handleSubscribe} style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                <input
                  type="email"
                  required
                  placeholder="Email manzilingizni kiriting..."
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="form-control"
                  style={{ flex: '1 1 250px', margin: 0 }}
                />
                <button type="submit" className="btn btn-primary">
                  Obuna Bo'lish ⚡
                </button>
              </form>
            ) : (
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--accent-success)', fontWeight: 600 }}>
                <CheckCircle size={20} />
                <span>Muvaffaqiyatli obuna bo'ldingiz! Rahmat.</span>
              </div>
            )}
          </div>

          {/* Interactive Vocabulary Card (flip animation) */}
          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <h3 style={{ fontSize: '1.4rem', marginBottom: '0.75rem', textAlign: 'center', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
              <Sparkles size={16} style={{ color: 'var(--accent-secondary)' }} />
              <span>Kunlik IELTS So'zi (Interactive Flip)</span>
            </h3>
            <p style={{ textAlign: 'center', fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
              Kartani bosing va so'z ma'nosi hamda IELTS misollarini bilib oling.
            </p>

            {/* Flip Card Wrapper */}
            <div 
              onClick={() => setIsFlipped(!isFlipped)}
              style={{
                width: '100%',
                height: '240px',
                perspective: '1000px',
                cursor: 'pointer',
                margin: '0 auto',
                maxWidth: '400px'
              }}
            >
              <motion.div
                animate={{ rotateY: isFlipped ? 180 : 0 }}
                transition={{ duration: 0.6 }}
                style={{
                  width: '100%',
                  height: '100%',
                  transformStyle: 'preserve-3d',
                  position: 'relative'
                }}
              >
                {/* Front Side */}
                <div style={{
                  position: 'absolute', width: '100%', height: '100%', backfaceVisibility: 'hidden',
                  background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: '16px',
                  display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '2rem',
                  boxShadow: '0 10px 25px rgba(0,0,0,0.2)'
                }}>
                  <span style={{ fontSize: '0.75rem', color: 'var(--accent-primary)', fontWeight: 700, textTransform: 'uppercase', marginBottom: '0.5rem' }}>
                    adjective
                  </span>
                  <div style={{ fontSize: '2.5rem', fontWeight: 800, color: '#fff', fontFamily: 'var(--font-display)', marginBottom: '1rem' }}>
                    Pragmatic
                  </div>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    Batafsil ko'rish uchun bosing 🔄
                  </span>
                </div>

                {/* Back Side */}
                <div style={{
                  position: 'absolute', width: '100%', height: '100%', backfaceVisibility: 'hidden',
                  background: 'var(--bg-tertiary)', border: '1px solid rgba(139, 92, 246, 0.3)', borderRadius: '16px',
                  transform: 'rotateY(180deg)', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '2rem',
                  boxShadow: '0 10px 25px rgba(139, 92, 246, 0.1)'
                }}>
                  <div style={{ marginBottom: '0.5rem', fontSize: '0.95rem' }}>
                    <strong style={{ color: 'var(--accent-success)' }}>Ma'nosi:</strong> Realistik, amaliy yondashuvga asoslangan (practical).
                  </div>
                  <div style={{ marginBottom: '0.75rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                    <strong style={{ color: '#fff' }}>IELTS Misol:</strong> "We need to take a pragmatic approach to solving the environmental issues, rather than just discussing theory."
                  </div>
                  <div style={{ borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '0.5rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    💡 <strong style={{ color: 'var(--accent-secondary)' }}>Maslahat:</strong> Writing va Speakingda "sensible" yoki "realistic" so'zlari o'rniga ishlating (Band score 7.5+).
                  </div>
                </div>

              </motion.div>
            </div>
          </div>

        </div>

      </div>

      <style jsx global>{`
        @media (max-width: 767px) {
          .search-filter-wrapper {
            flex-direction: column !important;
            align-items: stretch !important;
          }
          .tags-container {
            justify-content: flex-start !important;
          }
        }
      `}</style>
    </div>
  );
}
