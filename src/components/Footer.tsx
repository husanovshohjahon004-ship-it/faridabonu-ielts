'use client';

import React from 'react';
import Link from 'next/link';
import { GraduationCap, Send, Mail, ArrowRight } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer style={{
      backgroundColor: 'var(--bg-secondary)',
      borderTop: '1px solid var(--border-color)',
      padding: '4rem 0 2rem 0',
      marginTop: 'auto',
      position: 'relative',
      zIndex: 10
    }}>
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '3rem',
          marginBottom: '3rem'
        }}>
          {/* Brand Info */}
          <div>
            <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700, fontSize: '1.25rem', fontFamily: 'var(--font-display)', marginBottom: '1rem' }}>
              <GraduationCap size={28} style={{ color: 'var(--accent-primary)' }} />
              <span>
                Faridabonu<span style={{ color: 'var(--accent-secondary)' }}>.</span>
              </span>
            </Link>
            <p style={{ fontSize: '0.9rem', marginBottom: '1.5rem', maxWidth: '300px' }}>
              IELTS 8.5 ko'rsatkichli mentor boshchiligidagi SaaS va individual yondashuvga asoslangan o'quv platformasi.
            </p>
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <a href="https://t.me/your_telegram_channel_username" target="_blank" rel="noopener noreferrer" style={{
                width: '36px', height: '36px', borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.03)', border: '1px solid var(--border-color)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-secondary)', transition: 'all 0.2s'
              }} className="social-icon">
                <Send size={16} />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" style={{
                width: '36px', height: '36px', borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.03)', border: '1px solid var(--border-color)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-secondary)', transition: 'all 0.2s'
              }} className="social-icon">
                <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </a>
              <a href="mailto:mentor@faridabonu.uz" style={{
                width: '36px', height: '36px', borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.03)', border: '1px solid var(--border-color)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-secondary)', transition: 'all 0.2s'
              }} className="social-icon">
                <Mail size={16} />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" style={{
                width: '36px', height: '36px', borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.03)', border: '1px solid var(--border-color)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-secondary)', transition: 'all 0.2s'
              }} className="social-icon">
                <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path>
                  <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '1.25rem', letterSpacing: '0.05em', textTransform: 'uppercase' }}>Havolalar</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <li>
                <Link href="/" style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', transition: 'color 0.2s' }} className="footer-link">Bosh sahifa</Link>
              </li>
              <li>
                <Link href="/about" style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', transition: 'color 0.2s' }} className="footer-link">Men haqimda</Link>
              </li>
              <li>
                <Link href="/courses" style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', transition: 'color 0.2s' }} className="footer-link">Kurslar & Tariflar</Link>
              </li>
              <li>
                <Link href="/resources" style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', transition: 'color 0.2s' }} className="footer-link">Bepul Resurslar</Link>
              </li>
              <li>
                <Link href="/contact" style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', transition: 'color 0.2s' }} className="footer-link">Aloqa</Link>
              </li>
            </ul>
          </div>

          {/* Core Info */}
          <div>
            <h4 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '1.25rem', letterSpacing: '0.05em', textTransform: 'uppercase' }}>Natijalarimiz</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
              <li style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.03)', paddingBottom: '0.5rem' }}>
                <span>Mentor shaxsiy balli:</span>
                <strong style={{ color: '#fff' }}>IELTS 8.5</strong>
              </li>
              <li style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.03)', paddingBottom: '0.5rem' }}>
                <span>Bitiruvchilar soni:</span>
                <strong style={{ color: '#fff' }}>300+ talaba</strong>
              </li>
              <li style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.03)', paddingBottom: '0.5rem' }}>
                <span>O'rtacha natija:</span>
                <strong style={{ color: 'var(--accent-success)' }}>7.5 Band</strong>
              </li>
            </ul>
          </div>

          {/* Newsletter / Action */}
          <div>
            <h4 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '1.25rem', letterSpacing: '0.05em', textTransform: 'uppercase' }}>Kanalimizga obuna bo'ling</h4>
            <p style={{ fontSize: '0.9rem', marginBottom: '1rem' }}>
              IELTS bo'yicha har kunlik yangiliklar, foydali materiallar va Speaking yordamchilarini bizning Telegram kanalimizda kuzatib boring.
            </p>
            <a href="https://t.me/your_telegram_channel_username" target="_blank" rel="noopener noreferrer" className="btn btn-primary" style={{
              width: '100%', gap: '0.5rem', fontSize: '0.85rem'
            }}>
              Kanalga qo'shilish <ArrowRight size={16} />
            </a>
          </div>
        </div>

        {/* Bottom copyright details */}
        <div style={{
          borderTop: '1px solid var(--border-color)',
          paddingTop: '2rem',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '1rem',
          fontSize: '0.85rem',
          color: 'var(--text-muted)'
        }} className="footer-bottom">
          <div>
            &copy; {currentYear} Faridabonu Husanboyeva. Barcha huquqlar himoyalangan.
          </div>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            <Link href="/courses" style={{ transition: 'color 0.2s' }} className="footer-link">Mentorlik dasturi</Link>
            <Link href="/resources" style={{ transition: 'color 0.2s' }} className="footer-link">Diagnostika Testi</Link>
          </div>
        </div>
      </div>

      <style jsx>{`
        .social-icon:hover {
          color: #fff !important;
          border-color: var(--accent-primary) !important;
          box-shadow: 0 0 10px rgba(139, 92, 246, 0.3);
          transform: translateY(-2px);
        }
        .footer-link:hover {
          color: #fff !important;
        }
        @media (min-width: 768px) {
          .footer-bottom {
            flex-direction: row !important;
          }
        }
      `}</style>
    </footer>
  );
}
