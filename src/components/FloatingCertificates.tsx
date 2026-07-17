'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Award, User, ShieldCheck } from 'lucide-react';

interface CertificateProps {
  name: string;
  candidateId: string;
  listening: string;
  reading: string;
  writing: string;
  speaking: string;
  overall: string;
  date: string;
  initialX: number;
  initialY: number;
  rotation: number;
  floatDuration: number;
  gender: 'M' | 'F';
}

const certificatesData: CertificateProps[] = [
  {
    name: "SABIR ISLAM",
    candidateId: "AC5029684",
    listening: "8.5",
    reading: "8.5",
    writing: "7.0",
    speaking: "7.5",
    overall: "8.0",
    date: "10/JAN/2026",
    initialX: 10,
    initialY: 40,
    rotation: -6,
    floatDuration: 8,
    gender: 'M'
  },
  {
    name: "SHAHZODA ALIMOVA",
    candidateId: "UZ8019483",
    listening: "8.0",
    reading: "8.0",
    writing: "7.5",
    speaking: "7.5",
    overall: "7.5",
    date: "22/FEB/2026",
    initialX: 68,
    initialY: 10,
    rotation: 5,
    floatDuration: 10,
    gender: 'F'
  },
  {
    name: "DIYORBEK TO'RAYEV",
    candidateId: "UZ0372948",
    listening: "8.5",
    reading: "8.0",
    writing: "7.0",
    speaking: "8.5",
    overall: "8.0",
    date: "14/MAR/2026",
    initialX: 5,
    initialY: 65,
    rotation: 8,
    floatDuration: 9,
    gender: 'M'
  },
  {
    name: "MOHIRA YO'LDOSHEVA",
    candidateId: "UZ9928471",
    listening: "7.5",
    reading: "8.0",
    writing: "7.5",
    speaking: "7.5",
    overall: "7.5",
    date: "05/APR/2026",
    initialX: 75,
    initialY: 60,
    rotation: -4,
    floatDuration: 12,
    gender: 'F'
  }
];

function MiniIELTSCertificate({
  name,
  candidateId,
  listening,
  reading,
  writing,
  speaking,
  overall,
  date,
  initialX,
  initialY,
  rotation,
  floatDuration,
  gender
}: CertificateProps) {
  return (
    <motion.div
      drag
      dragElastic={0.2}
      whileDrag={{ scale: 1.08, zIndex: 100, cursor: 'grabbing' }}
      initial={{ x: `${initialX}vw`, y: `${initialY}vh`, rotate: rotation, opacity: 0, scale: 0.8 }}
      animate={{ 
        opacity: [0, 0.9, 0.9],
        scale: [0.8, 1, 1],
        y: [
          `${initialY}vh`,
          `${initialY - 3}vh`,
          `${initialY + 2}vh`,
          `${initialY}vh`
        ],
        x: [
          `${initialX}vw`,
          `${initialX + 1.5}vw`,
          `${initialX - 1}vw`,
          `${initialX}vw`
        ],
        rotate: [rotation, rotation + 2, rotation - 2, rotation]
      }}
      transition={{
        opacity: { duration: 1 },
        scale: { duration: 1 },
        y: {
          duration: floatDuration,
          repeat: Infinity,
          ease: "easeInOut"
        },
        x: {
          duration: floatDuration * 1.2,
          repeat: Infinity,
          ease: "easeInOut"
        },
        rotate: {
          duration: floatDuration * 1.5,
          repeat: Infinity,
          ease: "easeInOut"
        }
      }}
      whileHover={{ 
        scale: 1.05, 
        zIndex: 50, 
        rotate: 0,
        boxShadow: "0 0 25px rgba(139, 92, 246, 0.4)",
        borderColor: "rgba(139, 92, 246, 0.4)"
      }}
      style={{
        position: 'absolute',
        width: '190px',
        height: '270px',
        background: 'linear-gradient(135deg, rgba(17, 24, 39, 0.92) 0%, rgba(9, 12, 20, 0.96) 100%)',
        border: '1px solid rgba(255, 255, 255, 0.08)',
        borderRadius: '12px',
        padding: '0.75rem',
        boxShadow: '0 15px 35px rgba(0,0,0,0.5)',
        cursor: 'grab',
        userSelect: 'none',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.4rem',
        fontSize: '0.6rem',
        fontFamily: 'var(--font-sans)',
        pointerEvents: 'auto',
        zIndex: 10,
        overflow: 'hidden'
      }}
    >
      {/* Background watermark simulation */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
        backgroundImage: 'radial-gradient(rgba(255,255,255,0.015) 1px, transparent 0)',
        backgroundSize: '8px 8px',
        pointerEvents: 'none',
        zIndex: 1
      }}></div>

      {/* 1. Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(255,255,255,0.06)', paddingBottom: '0.3rem', zIndex: 2 }}>
        <div>
          <strong style={{ fontSize: '0.95rem', fontWeight: 900, color: 'var(--accent-secondary)', letterSpacing: '0.05rem' }}>IELTS</strong>
          <div style={{ fontSize: '0.4rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Test Report Form</div>
        </div>
        <div style={{ 
          fontSize: '0.45rem', padding: '0.1rem 0.25rem', backgroundColor: 'rgba(255,255,255,0.03)', 
          border: '1px solid rgba(255,255,255,0.08)', borderRadius: '3px', color: 'var(--text-secondary)'
        }}>
          GENERAL TRAINING
        </div>
      </div>

      {/* 2. Candidate details section */}
      <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.2rem', zIndex: 2 }}>
        {/* Profile Picture Placeholder */}
        <div style={{ 
          width: '42px', height: '52px', backgroundColor: 'rgba(255,255,255,0.03)', 
          border: '1px solid rgba(255,255,255,0.08)', borderRadius: '4px',
          display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)',
          flexShrink: 0
        }}>
          <User size={20} />
        </div>
        
        {/* Detail Fields */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.15rem', flexGrow: 1 }}>
          <div>
            <div style={{ fontSize: '0.35rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Candidate Name</div>
            <div style={{ fontWeight: 700, color: '#fff', fontSize: '0.55rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{name}</div>
          </div>
          <div>
            <div style={{ fontSize: '0.35rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Candidate ID</div>
            <div style={{ color: 'var(--text-secondary)', fontSize: '0.5rem', fontFamily: 'var(--font-mono)' }}>{candidateId}</div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <div>
              <span style={{ fontSize: '0.35rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Sex</span>
              <div style={{ color: 'var(--text-secondary)', fontSize: '0.45rem' }}>{gender}</div>
            </div>
            <div>
              <span style={{ fontSize: '0.35rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Date</span>
              <div style={{ color: 'var(--text-secondary)', fontSize: '0.45rem' }}>{date}</div>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Scores Table */}
      <div style={{ marginTop: '0.3rem', zIndex: 2 }}>
        <div style={{ fontSize: '0.38rem', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '0.15rem' }}>Test Results</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '0.2rem', textAlign: 'center' }}>
          
          <div style={{ backgroundColor: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '3px', padding: '0.2rem 0' }}>
            <div style={{ fontSize: '0.35rem', color: 'var(--text-muted)' }}>L</div>
            <strong style={{ color: '#fff', fontSize: '0.55rem' }}>{listening}</strong>
          </div>

          <div style={{ backgroundColor: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '3px', padding: '0.2rem 0' }}>
            <div style={{ fontSize: '0.35rem', color: 'var(--text-muted)' }}>R</div>
            <strong style={{ color: '#fff', fontSize: '0.55rem' }}>{reading}</strong>
          </div>

          <div style={{ backgroundColor: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '3px', padding: '0.2rem 0' }}>
            <div style={{ fontSize: '0.35rem', color: 'var(--text-muted)' }}>W</div>
            <strong style={{ color: '#fff', fontSize: '0.55rem' }}>{writing}</strong>
          </div>

          <div style={{ backgroundColor: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '3px', padding: '0.2rem 0' }}>
            <div style={{ fontSize: '0.35rem', color: 'var(--text-muted)' }}>S</div>
            <strong style={{ color: '#fff', fontSize: '0.55rem' }}>{speaking}</strong>
          </div>

          {/* Overall score highlighted */}
          <div style={{ 
            backgroundColor: 'rgba(16, 185, 129, 0.1)', 
            border: '1px solid rgba(16, 185, 129, 0.25)', 
            borderRadius: '3px', 
            padding: '0.2rem 0',
            boxShadow: '0 0 8px rgba(16, 185, 129, 0.15)'
          }}>
            <div style={{ fontSize: '0.35rem', color: 'var(--accent-success)', fontWeight: 600 }}>OVERALL</div>
            <strong style={{ color: 'var(--accent-success)', fontSize: '0.65rem' }}>{overall}</strong>
          </div>

        </div>
      </div>

      {/* 4. Administrator Signature / stamps simulation */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.3rem', zIndex: 2 }}>
        <div>
          <div style={{ fontSize: '0.35rem', color: 'var(--text-muted)' }}>Validation Stamp</div>
          <div style={{ 
            width: '26px', height: '26px', borderRadius: '50%', border: '1px dashed rgba(16, 185, 129, 0.3)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', marginTop: '0.1rem'
          }}>
            <ShieldCheck size={12} style={{ color: 'var(--accent-success)', opacity: 0.6 }} />
          </div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: '0.35rem', color: 'var(--text-muted)' }}>Signature</div>
          <div style={{ 
            fontFamily: 'cursive', fontSize: '0.55rem', color: 'rgba(255,255,255,0.4)', 
            marginTop: '0.1rem', transform: 'rotate(-5deg)'
          }}>
            Husaneff
          </div>
        </div>
      </div>

      {/* 5. Footer Logos */}
      <div style={{ 
        marginTop: 'auto', borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: '0.4rem',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center', zIndex: 2,
        fontSize: '0.4rem', fontWeight: 600, color: 'var(--text-muted)', letterSpacing: '0.02rem'
      }}>
        <span>BRITISH COUNCIL</span>
        <span style={{ color: 'var(--accent-secondary)' }}>idp</span>
        <span>CAMBRIDGE</span>
      </div>

      {/* Top golden border ribbon mimicking the certificate edge */}
      <div style={{
        position: 'absolute', top: 0, left: 0, width: '4px', height: '100%',
        background: 'linear-gradient(to bottom, #d97706, #fbbf24, #d97706)'
      }}></div>

    </motion.div>
  );
}

export default function FloatingCertificates() {
  return (
    <div style={{ 
      position: 'absolute', 
      top: 0, 
      left: 0, 
      width: '100%', 
      height: '100%', 
      pointerEvents: 'none', 
      overflow: 'hidden',
      zIndex: 1
    }}>
      {certificatesData.map((cert) => (
        <MiniIELTSCertificate key={cert.candidateId} {...cert} />
      ))}
    </div>
  );
}
