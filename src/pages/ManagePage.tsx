import QRCode from 'qrcode';
import { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Copy, Check, ExternalLink, ChevronDown, ChevronUp, Trash2 } from 'lucide-react';
import { useInviteStore } from '../store/inviteStore';
import type { Attendance } from '../types';
import './QR.css';

const attendanceLabel: Record<Attendance, { label: string; color: string; bg: string }> = {
  yes:       { label: '참석',  color: '#4a6b4a', bg: '#e8f0e8' },
  no:        { label: '불참',  color: '#9a4a4a', bg: '#f0e8e8' },
  undecided: { label: '미정',  color: '#6b6464', bg: '#ede8e2' },
};


export default function ManagePage() {
  const [searchParams] = useSearchParams();
  const { invitation, deleteMessage, deleteRSVP } = useInviteStore();

  const code = searchParams.get('code') || invitation?.entryCode || '';
  const inviteUrl = `${window.location.origin}/invite/${code}`;

  const [qrImg, setQrImg]           = useState('');
  const [showOverlay, setShowOverlay] = useState(false);
  const [codeCopied, setCodeCopied] = useState(false);
  const [urlCopied, setUrlCopied]   = useState(false);
  const [showRsvp, setShowRsvp]     = useState(false);
  const [showMessages, setShowMessages] = useState(false);

  useEffect(() => {
    if (!code) return;
    QRCode.toDataURL(inviteUrl, {
      width: 240,
      margin: 2,
      color: { dark: '#2c1a0e', light: '#ffffff' },
    }).then(setQrImg);
  }, [code, inviteUrl]);

  const handleCopyCode = () => {
    navigator.clipboard.writeText(code);
    setCodeCopied(true);
    setTimeout(() => setCodeCopied(false), 2000);
  };

  const handleCopyUrl = () => {
    navigator.clipboard.writeText(inviteUrl);
    setUrlCopied(true);
    setTimeout(() => setUrlCopied(false), 2000);
  };

  if (!invitation) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 bg-ivory">
        <p className="text-gray-500">청첩장이 없습니다</p>
        <Link to="/create" className="px-6 py-3 bg-gray-900 text-white rounded-full text-sm">
          청첩장 만들기
        </Link>
      </div>
    );
  }

  const { couple, rsvpList, messages } = invitation;

  return (
    <>
      {/* ── 배경 ── */}
      <div className="qr-bg">
        <img src="/images/QRbackground.png" alt="" className="qr-bg-img" />
        <div className="qr-bg-overlay" />
      </div>

      {/* ── 헤더 ── */}
      <header className="qr-header">
        <span className="qr-logo">MomentIn</span>
      </header>

      {/* ── 메인 ── */}
      <main className="qr-main" style={{ alignItems: 'flex-start', paddingTop: 40, paddingBottom: 60 }}>
        <div style={{ width: '100%', maxWidth: 440, display: 'flex', flexDirection: 'column', gap: 16 }}>

          {/* ── QR 카드 ── */}
          <div className="qr-card">
            <div className="qr-img-wrap">
              {qrImg
                ? <img src={qrImg} alt="QR Code" className="qr-img" />
                : <div style={{ width: 200, height: 200, background: '#f0ece8', borderRadius: 4 }} />
              }
            </div>

            <button className="qr-code-row" onClick={handleCopyCode} title="클릭하여 복사">
              <Copy size={13} />
              <span>CODE : {code}</span>
              {codeCopied && <span className="qr-copied">복사됨!</span>}
            </button>

            <p className="qr-title">웨딩 페이지가 완성되었습니다!</p>
            <p className="qr-sub">QR코드나 접속 코드를 하객들에게 전달해주세요!</p>

            <button className="qr-btn" onClick={() => setShowOverlay(true)}>
              화면에 코드 띄우기
            </button>

            {/* 보조 버튼 행 */}
            <div style={{ display: 'flex', gap: 8, width: '100%' }}>
              <button
                onClick={handleCopyUrl}
                style={{
                  flex: 1, padding: '12px 0', borderRadius: 50,
                  border: '1px solid #d0c8c0', background: 'transparent',
                  fontFamily: 'Noto Serif KR, serif', fontSize: 13,
                  color: '#4a3020', cursor: 'pointer', display: 'flex',
                  alignItems: 'center', justifyContent: 'center', gap: 6,
                  transition: 'background 0.18s',
                }}
              >
                {urlCopied ? <Check size={13} /> : <Copy size={13} />}
                {urlCopied ? '복사됨!' : '링크 복사'}
              </button>
              <Link
                to={`/invite/${code}`}
                target="_blank"
                style={{
                  flex: 1, padding: '12px 0', borderRadius: 50,
                  border: '1px solid #d0c8c0', background: 'transparent',
                  fontFamily: 'Noto Serif KR, serif', fontSize: 13,
                  color: '#4a3020', cursor: 'pointer', display: 'flex',
                  alignItems: 'center', justifyContent: 'center', gap: 6,
                  textDecoration: 'none',
                }}
              >
                <ExternalLink size={13} />
                청첩장 보기
              </Link>
            </div>
          </div>

          {/* ── RSVP 현황 (있을 때만) ── */}
          {rsvpList.length > 0 && (
            <div style={{ background: 'rgba(255,255,255,0.96)', borderRadius: 16, overflow: 'hidden', boxShadow: '0 2px 16px rgba(0,0,0,0.12)' }}>
              <button
                onClick={() => setShowRsvp(v => !v)}
                style={{ width: '100%', padding: '18px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'none', border: 'none', cursor: 'pointer' }}
              >
                <span style={{ fontFamily: 'Noto Serif KR, serif', fontSize: 14, fontWeight: 500, color: '#2c1a0e' }}>
                  참석 현황 <span style={{ fontSize: 12, color: '#8a7a6a', marginLeft: 6 }}>{rsvpList.length}명 응답</span>
                </span>
                {showRsvp ? <ChevronUp size={16} color="#8a7a6a" /> : <ChevronDown size={16} color="#8a7a6a" />}
              </button>
              {showRsvp && (
                <div style={{ padding: '0 24px 20px', display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {rsvpList.map(r => {
                    const s = attendanceLabel[r.attendance];
                    return (
                      <div key={r.id} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 0', borderBottom: '0.5px solid #f0e8e0' }}>
                        <span style={{ flex: 1, fontSize: 13, color: '#3a2a1a' }}>{r.name}</span>
                        <span style={{ fontSize: 11, padding: '2px 8px', borderRadius: 20, backgroundColor: s.bg, color: s.color }}>{s.label}</span>
                        {r.guestCount > 0 && <span style={{ fontSize: 11, color: '#9a8a7a' }}>{r.guestCount}명</span>}
                        <button onClick={() => deleteRSVP(r.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#c0a090', padding: 4 }}>
                          <Trash2 size={13} />
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* ── 축하 메시지 (있을 때만) ── */}
          {messages.length > 0 && (
            <div style={{ background: 'rgba(255,255,255,0.96)', borderRadius: 16, overflow: 'hidden', boxShadow: '0 2px 16px rgba(0,0,0,0.12)' }}>
              <button
                onClick={() => setShowMessages(v => !v)}
                style={{ width: '100%', padding: '18px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'none', border: 'none', cursor: 'pointer' }}
              >
                <span style={{ fontFamily: 'Noto Serif KR, serif', fontSize: 14, fontWeight: 500, color: '#2c1a0e' }}>
                  축하 메시지 <span style={{ fontSize: 12, color: '#8a7a6a', marginLeft: 6 }}>{messages.length}개</span>
                </span>
                {showMessages ? <ChevronUp size={16} color="#8a7a6a" /> : <ChevronDown size={16} color="#8a7a6a" />}
              </button>
              {showMessages && (
                <div style={{ padding: '0 24px 20px', display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {messages.map(msg => (
                    <div key={msg.id} style={{ padding: '12px 0', borderBottom: '0.5px solid #f0e8e0' }}>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 4 }}>
                        <span style={{ fontSize: 13, fontWeight: 500, color: '#3a2a1a' }}>{msg.authorName}</span>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                          <span style={{ fontSize: 11, color: '#b0a090' }}>{msg.createdAt}</span>
                          <button onClick={() => deleteMessage(msg.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#c0a090', padding: 2 }}>
                            <Trash2 size={13} />
                          </button>
                        </div>
                      </div>
                      <p style={{ fontSize: 12, color: '#6a5a4a', lineHeight: 1.7 }}>{msg.content}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

        </div>
      </main>

      {/* ── 화면에 코드 띄우기 오버레이 ── */}
      {showOverlay && (
        <div className="qr-overlay" onClick={() => setShowOverlay(false)}>
          <div className="qr-overlay-card" onClick={e => e.stopPropagation()}>
            <div className="qr-overlay-left">
              <p className="qr-overlay-guide">
                모먼트인에 접속하고 신랑<span className="heart">♥</span>신부를<br />축하해주세요!
              </p>
            </div>
            <div className="qr-overlay-center">
              <p className="qr-overlay-label">접속 코드 :</p>
              <p className="qr-overlay-code">{code}</p>
            </div>
            <div className="qr-overlay-right">
              {qrImg && <img src={qrImg} alt="QR" className="qr-overlay-img" />}
            </div>
            <button className="qr-overlay-close" onClick={() => setShowOverlay(false)}>✕</button>
          </div>
          <p className="qr-overlay-script">We're getting married</p>
        </div>
      )}
    </>
  );
}
