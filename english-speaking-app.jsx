import { useState, useEffect, useRef } from "react";

const style = `
  @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&family=Fredoka+One&display=swap');

  * { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --sky: #4FC3F7;
    --mint: #69F0AE;
    --coral: #FF7043;
    --lemon: #FFD740;
    --purple: #CE93D8;
    --navy: #1A1B3A;
    --card: #242550;
    --card2: #2E2F5B;
    --text: #F0F4FF;
    --muted: #8B8FBF;
  }

  body { font-family: 'Nunito', sans-serif; background: var(--navy); color: var(--text); }

  @keyframes float {
    0%, 100% { transform: translateY(0px) rotate(0deg); }
    33% { transform: translateY(-12px) rotate(2deg); }
    66% { transform: translateY(-6px) rotate(-1deg); }
  }
  @keyframes pulse-ring {
    0% { transform: scale(1); opacity: 0.8; }
    100% { transform: scale(1.6); opacity: 0; }
  }
  @keyframes wave {
    0%, 100% { height: 6px; }
    50% { height: 28px; }
  }
  @keyframes slide-up {
    from { opacity: 0; transform: translateY(24px); }
    to { opacity: 1; transform: translateY(0); }
  }
  @keyframes pop-in {
    0% { transform: scale(0.5); opacity: 0; }
    70% { transform: scale(1.1); }
    100% { transform: scale(1); opacity: 1; }
  }
  @keyframes shimmer {
    0% { background-position: -200% center; }
    100% { background-position: 200% center; }
  }
  @keyframes spin-slow {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }
  @keyframes bounce-dot {
    0%, 80%, 100% { transform: scale(0.6); opacity: 0.4; }
    40% { transform: scale(1); opacity: 1; }
  }
  @keyframes streak {
    0% { transform: translateX(-100%) skewX(-15deg); opacity: 0; }
    20% { opacity: 1; }
    100% { transform: translateX(300%) skewX(-15deg); opacity: 0; }
  }
  @keyframes confetti-fall {
    0% { transform: translateY(-10px) rotate(0deg); opacity: 1; }
    100% { transform: translateY(80px) rotate(360deg); opacity: 0; }
  }
  @keyframes glow-pulse {
    0%, 100% { box-shadow: 0 0 20px rgba(79,195,247,0.3); }
    50% { box-shadow: 0 0 40px rgba(79,195,247,0.7), 0 0 60px rgba(105,240,174,0.3); }
  }
  @keyframes star-twinkle {
    0%, 100% { opacity: 1; transform: scale(1); }
    50% { opacity: 0.3; transform: scale(0.7); }
  }
  @keyframes progress-fill {
    from { width: 0%; }
    to { width: var(--target-width); }
  }

  .app-shell {
    width: 390px;
    min-height: 844px;
    margin: 0 auto;
    background: var(--navy);
    position: relative;
    overflow: hidden;
    border-radius: 48px;
    box-shadow: 0 40px 120px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.06);
  }

  .bg-orbs {
    position: absolute; inset: 0; pointer-events: none; z-index: 0;
    overflow: hidden;
  }
  .orb {
    position: absolute; border-radius: 50%; filter: blur(60px); opacity: 0.15;
  }
  .orb-1 { width: 280px; height: 280px; background: var(--sky); top: -80px; right: -60px; animation: float 8s ease-in-out infinite; }
  .orb-2 { width: 200px; height: 200px; background: var(--purple); bottom: 100px; left: -60px; animation: float 10s ease-in-out infinite reverse; }
  .orb-3 { width: 150px; height: 150px; background: var(--mint); top: 40%; right: -40px; animation: float 12s ease-in-out infinite 2s; }

  .screen { position: relative; z-index: 1; }

  /* ── HOME SCREEN ── */
  .home-screen { padding: 56px 24px 32px; animation: slide-up 0.5s ease; }

  .status-bar { display: flex; justify-content: space-between; align-items: center; margin-bottom: 32px; font-size: 12px; color: var(--muted); font-weight: 700; }

  .greeting-section { margin-bottom: 28px; }
  .greeting-row { display: flex; justify-content: space-between; align-items: flex-start; }
  .greeting-label { font-size: 14px; color: var(--muted); font-weight: 700; margin-bottom: 4px; }
  .greeting-name { font-family: 'Fredoka One', cursive; font-size: 32px; color: var(--text); line-height: 1.1; }
  .greeting-name span { color: var(--lemon); }

  .avatar-btn {
    width: 52px; height: 52px; border-radius: 50%;
    background: linear-gradient(135deg, var(--sky), var(--purple));
    display: flex; align-items: center; justify-content: center;
    font-size: 24px; cursor: pointer; border: none;
    box-shadow: 0 4px 16px rgba(79,195,247,0.4);
    animation: glow-pulse 3s ease-in-out infinite;
    transition: transform 0.2s;
  }
  .avatar-btn:hover { transform: scale(1.08); }

  .streak-banner {
    background: linear-gradient(135deg, rgba(255,215,64,0.15), rgba(255,112,67,0.1));
    border: 1px solid rgba(255,215,64,0.3);
    border-radius: 20px;
    padding: 14px 18px;
    display: flex; align-items: center; gap: 12px;
    margin-bottom: 24px; cursor: pointer;
    transition: transform 0.2s;
    overflow: hidden; position: relative;
  }
  .streak-banner::after {
    content: ''; position: absolute; top: 0; left: 0; right: 0; bottom: 0;
    background: linear-gradient(90deg, transparent, rgba(255,255,255,0.06), transparent);
    animation: streak 3s ease-in-out infinite 1s;
  }
  .streak-banner:hover { transform: scale(1.01); }
  .streak-icon { font-size: 32px; animation: float 3s ease-in-out infinite; }
  .streak-info flex-1 { flex: 1; }
  .streak-count { font-family: 'Fredoka One', cursive; font-size: 24px; color: var(--lemon); }
  .streak-label { font-size: 12px; color: var(--muted); font-weight: 700; }
  .streak-badge { background: var(--lemon); color: var(--navy); font-size: 10px; font-weight: 900; padding: 3px 8px; border-radius: 20px; }

  .section-title { font-size: 12px; font-weight: 900; color: var(--muted); text-transform: uppercase; letter-spacing: 1.5px; margin-bottom: 14px; }

  .mode-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 24px; }
  .mode-card {
    border-radius: 24px; padding: 20px 16px; cursor: pointer; border: none;
    position: relative; overflow: hidden; text-align: left;
    transition: transform 0.2s, box-shadow 0.2s;
    animation: slide-up 0.5s ease both;
  }
  .mode-card:nth-child(1) { animation-delay: 0.05s; }
  .mode-card:nth-child(2) { animation-delay: 0.1s; }
  .mode-card:nth-child(3) { animation-delay: 0.15s; }
  .mode-card:nth-child(4) { animation-delay: 0.2s; }
  .mode-card:hover { transform: translateY(-4px) scale(1.02); }
  .mode-card::before { content: ''; position: absolute; inset: 0; opacity: 0; background: rgba(255,255,255,0.08); transition: opacity 0.2s; }
  .mode-card:hover::before { opacity: 1; }

  .mc-ai { background: linear-gradient(135deg, #1E3A5F, #2A4A7A); box-shadow: 0 8px 24px rgba(30,90,150,0.4); }
  .mc-chat { background: linear-gradient(135deg, #2D1B4E, #3D2565); box-shadow: 0 8px 24px rgba(100,50,180,0.4); }
  .mc-story { background: linear-gradient(135deg, #1A3D2E, #2A5540); box-shadow: 0 8px 24px rgba(50,150,100,0.4); }
  .mc-battle { background: linear-gradient(135deg, #4A1A1A, #6A2525); box-shadow: 0 8px 24px rgba(180,50,50,0.4); }

  .mode-emoji { font-size: 36px; margin-bottom: 10px; display: block; animation: float 4s ease-in-out infinite; }
  .mc-chat .mode-emoji { animation-delay: 0.5s; }
  .mc-story .mode-emoji { animation-delay: 1s; }
  .mc-battle .mode-emoji { animation-delay: 1.5s; }
  .mode-name { font-family: 'Fredoka One', cursive; font-size: 17px; color: var(--text); display: block; margin-bottom: 3px; }
  .mode-desc { font-size: 11px; color: rgba(240,244,255,0.55); font-weight: 600; }
  .mode-badge { position: absolute; top: 12px; right: 12px; font-size: 9px; font-weight: 900; padding: 3px 7px; border-radius: 20px; }
  .badge-hot { background: var(--coral); color: white; }
  .badge-new { background: var(--mint); color: var(--navy); }

  .daily-card {
    background: var(--card); border-radius: 24px; padding: 18px 20px;
    display: flex; align-items: center; gap: 16px; cursor: pointer;
    border: 1px solid rgba(255,255,255,0.06);
    transition: transform 0.2s; margin-bottom: 24px;
    animation: slide-up 0.5s ease 0.25s both;
  }
  .daily-card:hover { transform: translateX(4px); }
  .daily-icon { width: 52px; height: 52px; border-radius: 18px; background: linear-gradient(135deg, var(--lemon), var(--coral)); display: flex; align-items: center; justify-content: center; font-size: 26px; flex-shrink: 0; }
  .daily-content { flex: 1; }
  .daily-title { font-family: 'Fredoka One', cursive; font-size: 16px; margin-bottom: 4px; }
  .daily-sub { font-size: 11px; color: var(--muted); font-weight: 700; }
  .daily-xp { background: rgba(255,215,64,0.15); border: 1px solid rgba(255,215,64,0.3); color: var(--lemon); font-size: 11px; font-weight: 900; padding: 4px 10px; border-radius: 20px; white-space: nowrap; }

  .progress-section { margin-bottom: 24px; animation: slide-up 0.5s ease 0.3s both; }
  .progress-label { display: flex; justify-content: space-between; font-size: 12px; font-weight: 800; margin-bottom: 8px; }
  .progress-bar-bg { height: 10px; background: rgba(255,255,255,0.08); border-radius: 99px; overflow: hidden; }
  .progress-bar-fill {
    height: 100%; border-radius: 99px;
    background: linear-gradient(90deg, var(--sky), var(--mint));
    --target-width: 68%;
    animation: progress-fill 1.2s cubic-bezier(0.4,0,0.2,1) 0.8s both;
    position: relative; overflow: hidden;
  }
  .progress-bar-fill::after {
    content: ''; position: absolute; top: 0; left: 0; right: 0; bottom: 0;
    background: linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent);
    animation: streak 2s ease-in-out infinite 1.5s;
  }

  /* ── PRACTICE SCREEN ── */
  .practice-screen { padding: 56px 24px 32px; animation: slide-up 0.4s ease; }

  .top-bar { display: flex; align-items: center; gap: 16px; margin-bottom: 28px; }
  .back-btn { width: 40px; height: 40px; border-radius: 14px; background: var(--card); border: none; color: var(--text); font-size: 18px; cursor: pointer; display: flex; align-items: center; justify-content: center; transition: transform 0.15s; }
  .back-btn:hover { transform: scale(1.08); }
  .top-bar-title { font-family: 'Fredoka One', cursive; font-size: 22px; flex: 1; }
  .hp-bar { display: flex; gap: 4px; }
  .hp-heart { font-size: 16px; }

  .topic-chip { display: inline-flex; align-items: center; gap: 6px; background: rgba(79,195,247,0.12); border: 1px solid rgba(79,195,247,0.3); color: var(--sky); font-size: 12px; font-weight: 800; padding: 6px 14px; border-radius: 99px; margin-bottom: 24px; }

  .ai-bubble-area { display: flex; gap: 14px; margin-bottom: 28px; }
  .ai-avatar {
    width: 48px; height: 48px; flex-shrink: 0; border-radius: 50%;
    background: linear-gradient(135deg, var(--sky), var(--purple));
    display: flex; align-items: center; justify-content: center; font-size: 22px;
    box-shadow: 0 0 0 3px rgba(79,195,247,0.2);
    animation: glow-pulse 2s ease-in-out infinite;
  }
  .ai-bubble {
    background: var(--card); border-radius: 6px 22px 22px 22px;
    padding: 16px 18px; flex: 1;
    border: 1px solid rgba(255,255,255,0.06);
    font-size: 15px; line-height: 1.6; font-weight: 600;
    animation: pop-in 0.4s cubic-bezier(0.34,1.56,0.64,1) 0.2s both;
  }
  .ai-bubble em { color: var(--sky); font-style: normal; }

  .hint-pills { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 24px; }
  .hint-pill {
    background: var(--card2); border-radius: 99px;
    padding: 7px 14px; font-size: 12px; font-weight: 700;
    color: var(--muted); cursor: pointer;
    transition: all 0.2s; border: 1px solid transparent;
    animation: pop-in 0.3s ease both;
  }
  .hint-pill:nth-child(1) { animation-delay: 0.3s; }
  .hint-pill:nth-child(2) { animation-delay: 0.4s; }
  .hint-pill:nth-child(3) { animation-delay: 0.5s; }
  .hint-pill:hover { background: rgba(79,195,247,0.12); border-color: rgba(79,195,247,0.3); color: var(--sky); }

  .user-bubble {
    background: linear-gradient(135deg, rgba(79,195,247,0.15), rgba(105,240,174,0.1));
    border: 1px solid rgba(79,195,247,0.2);
    border-radius: 22px 6px 22px 22px;
    padding: 14px 18px; font-size: 14px; font-weight: 600;
    margin-left: 40px; margin-bottom: 24px; line-height: 1.6;
    animation: pop-in 0.4s cubic-bezier(0.34,1.56,0.64,1) both;
  }

  .score-chips { display: flex; gap: 8px; margin-left: 40px; margin-bottom: 28px; flex-wrap: wrap; }
  .score-chip { display: flex; align-items: center; gap: 5px; font-size: 11px; font-weight: 800; padding: 5px 10px; border-radius: 99px; animation: pop-in 0.3s ease both; }
  .sc-green { background: rgba(105,240,174,0.15); color: var(--mint); animation-delay: 0.1s; }
  .sc-blue { background: rgba(79,195,247,0.15); color: var(--sky); animation-delay: 0.2s; }
  .sc-yellow { background: rgba(255,215,64,0.15); color: var(--lemon); animation-delay: 0.3s; }

  .mic-area { display: flex; flex-direction: column; align-items: center; gap: 16px; padding: 24px 0; }
  .mic-wrapper { position: relative; }
  .mic-ring {
    position: absolute; inset: -12px; border-radius: 50%;
    border: 2px solid rgba(79,195,247,0.5);
    animation: pulse-ring 1.8s ease-out infinite;
  }
  .mic-ring-2 {
    position: absolute; inset: -24px; border-radius: 50%;
    border: 2px solid rgba(105,240,174,0.3);
    animation: pulse-ring 1.8s ease-out infinite 0.6s;
  }
  .mic-btn {
    width: 80px; height: 80px; border-radius: 50%; border: none; cursor: pointer;
    background: linear-gradient(135deg, var(--sky), var(--mint));
    font-size: 34px; display: flex; align-items: center; justify-content: center;
    box-shadow: 0 8px 30px rgba(79,195,247,0.5);
    transition: transform 0.15s, box-shadow 0.15s;
    position: relative; z-index: 1;
  }
  .mic-btn:hover { transform: scale(1.08); box-shadow: 0 12px 40px rgba(79,195,247,0.7); }
  .mic-btn.recording { background: linear-gradient(135deg, var(--coral), var(--lemon)); box-shadow: 0 8px 30px rgba(255,112,67,0.6); }

  .waveform { display: flex; align-items: center; gap: 4px; height: 40px; }
  .wave-bar {
    width: 4px; background: var(--sky); border-radius: 99px;
    animation: wave 0.8s ease-in-out infinite;
  }
  .wave-bar:nth-child(1) { animation-delay: 0s; height: 12px; }
  .wave-bar:nth-child(2) { animation-delay: 0.1s; height: 20px; }
  .wave-bar:nth-child(3) { animation-delay: 0.2s; height: 28px; }
  .wave-bar:nth-child(4) { animation-delay: 0.3s; height: 16px; }
  .wave-bar:nth-child(5) { animation-delay: 0.4s; height: 24px; }
  .wave-bar:nth-child(6) { animation-delay: 0.5s; height: 14px; }
  .wave-bar:nth-child(7) { animation-delay: 0.3s; height: 20px; }
  .wave-bar:nth-child(8) { animation-delay: 0.2s; height: 10px; }
  .wave-bar:nth-child(9) { animation-delay: 0.1s; height: 18px; }
  .mic-hint { font-size: 12px; color: var(--muted); font-weight: 700; }

  /* ── RESULT SCREEN ── */
  .result-screen { padding: 56px 24px 32px; animation: slide-up 0.4s ease; }
  .result-header { text-align: center; margin-bottom: 32px; }
  .result-emoji { font-size: 72px; animation: pop-in 0.5s cubic-bezier(0.34,1.56,0.64,1) both; display: block; }
  .result-title { font-family: 'Fredoka One', cursive; font-size: 32px; margin: 12px 0 6px; animation: slide-up 0.4s ease 0.2s both; }
  .result-sub { font-size: 14px; color: var(--muted); font-weight: 700; animation: slide-up 0.4s ease 0.3s both; }

  .score-ring-area { display: flex; justify-content: center; margin-bottom: 32px; animation: pop-in 0.5s ease 0.3s both; }
  .score-ring { width: 140px; height: 140px; position: relative; }
  .score-ring svg { transform: rotate(-90deg); }
  .score-ring-track { fill: none; stroke: rgba(255,255,255,0.08); stroke-width: 12; }
  .score-ring-fill { fill: none; stroke-width: 12; stroke-linecap: round; transition: stroke-dashoffset 1.5s cubic-bezier(0.4,0,0.2,1); }
  .score-center { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; }
  .score-num { font-family: 'Fredoka One', cursive; font-size: 36px; line-height: 1; }
  .score-max { font-size: 12px; color: var(--muted); font-weight: 700; }

  .metrics-grid { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 10px; margin-bottom: 24px; }
  .metric-card { background: var(--card); border-radius: 18px; padding: 14px 10px; text-align: center; animation: pop-in 0.4s ease both; }
  .metric-card:nth-child(1) { animation-delay: 0.4s; }
  .metric-card:nth-child(2) { animation-delay: 0.5s; }
  .metric-card:nth-child(3) { animation-delay: 0.6s; }
  .metric-val { font-family: 'Fredoka One', cursive; font-size: 22px; }
  .metric-label { font-size: 10px; color: var(--muted); font-weight: 800; margin-top: 2px; text-transform: uppercase; letter-spacing: 0.5px; }

  .feedback-card { background: var(--card); border-radius: 20px; padding: 18px; margin-bottom: 20px; border: 1px solid rgba(255,255,255,0.06); animation: slide-up 0.4s ease 0.5s both; }
  .feedback-title { font-size: 11px; font-weight: 900; color: var(--muted); text-transform: uppercase; letter-spacing: 1.5px; margin-bottom: 12px; }
  .feedback-item { display: flex; gap: 10px; align-items: flex-start; margin-bottom: 10px; font-size: 13px; font-weight: 600; line-height: 1.5; }
  .feedback-dot { width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0; margin-top: 5px; }
  .dot-green { background: var(--mint); }
  .dot-yellow { background: var(--lemon); }

  .xp-banner {
    background: linear-gradient(135deg, rgba(255,215,64,0.1), rgba(255,112,67,0.08));
    border: 1px solid rgba(255,215,64,0.25);
    border-radius: 20px; padding: 16px 20px;
    display: flex; align-items: center; justify-content: space-between;
    margin-bottom: 20px; animation: slide-up 0.4s ease 0.6s both;
    overflow: hidden; position: relative;
  }
  .xp-banner::after {
    content: ''; position: absolute; top: 0; left: 0; right: 0; bottom: 0;
    background: linear-gradient(90deg, transparent, rgba(255,255,255,0.05), transparent);
    animation: streak 2.5s ease-in-out infinite;
  }
  .xp-left { display: flex; align-items: center; gap: 10px; }
  .xp-icon { font-size: 28px; animation: float 3s ease-in-out infinite; }
  .xp-val { font-family: 'Fredoka One', cursive; font-size: 26px; color: var(--lemon); }
  .xp-label { font-size: 12px; color: var(--muted); font-weight: 700; }

  .action-row { display: flex; gap: 10px; }
  .btn-secondary {
    flex: 1; background: var(--card); border: 1px solid rgba(255,255,255,0.08);
    border-radius: 18px; padding: 16px; font-family: 'Nunito', sans-serif;
    font-size: 14px; font-weight: 800; color: var(--text); cursor: pointer;
    transition: transform 0.15s, background 0.15s;
  }
  .btn-secondary:hover { background: var(--card2); transform: scale(1.02); }
  .btn-primary {
    flex: 2; border: none; border-radius: 18px; padding: 16px;
    font-family: 'Nunito', sans-serif; font-size: 15px; font-weight: 900; color: var(--navy);
    cursor: pointer; transition: transform 0.15s, box-shadow 0.15s;
    background: linear-gradient(135deg, var(--sky), var(--mint));
    box-shadow: 0 6px 20px rgba(79,195,247,0.4);
  }
  .btn-primary:hover { transform: translateY(-2px) scale(1.02); box-shadow: 0 10px 30px rgba(79,195,247,0.6); }

  /* ── NAV BAR ── */
  .nav-bar {
    position: absolute; bottom: 0; left: 0; right: 0;
    background: rgba(26,27,58,0.95); backdrop-filter: blur(20px);
    border-top: 1px solid rgba(255,255,255,0.06);
    display: flex; padding: 12px 0 28px;
  }
  .nav-item { flex: 1; display: flex; flex-direction: column; align-items: center; gap: 4px; cursor: pointer; }
  .nav-icon { width: 36px; height: 36px; border-radius: 12px; display: flex; align-items: center; justify-content: center; font-size: 18px; transition: all 0.2s; }
  .nav-item.active .nav-icon { background: rgba(79,195,247,0.15); }
  .nav-label { font-size: 10px; font-weight: 800; color: var(--muted); }
  .nav-item.active .nav-label { color: var(--sky); }
  .nav-dot { width: 4px; height: 4px; border-radius: 50%; background: var(--sky); }

  /* ── CONFETTI ── */
  .confetti-piece {
    position: absolute; width: 8px; height: 8px; border-radius: 2px;
    animation: confetti-fall 1.5s ease forwards;
    pointer-events: none;
  }

  /* ── STARS ── */
  .star { position: absolute; pointer-events: none; font-size: 14px; animation: star-twinkle ease-in-out infinite; }

  .typing-dots { display: flex; gap: 4px; align-items: center; padding: 4px 0; }
  .typing-dot { width: 7px; height: 7px; border-radius: 50%; background: var(--muted); animation: bounce-dot 1.2s ease-in-out infinite; }
  .typing-dot:nth-child(2) { animation-delay: 0.2s; }
  .typing-dot:nth-child(3) { animation-delay: 0.4s; }
`;

const SCREENS = ["home", "practice", "result"];

const confettiColors = ["#4FC3F7", "#69F0AE", "#FF7043", "#FFD740", "#CE93D8"];

function Confetti({ show }) {
  if (!show) return null;
  const pieces = Array.from({ length: 18 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 90 + 5}%`,
    delay: `${Math.random() * 0.8}s`,
    color: confettiColors[i % confettiColors.length],
    size: `${6 + Math.random() * 6}px`,
    borderRadius: Math.random() > 0.5 ? "50%" : "2px",
  }));
  return (
    <>
      {pieces.map((p) => (
        <div
          key={p.id}
          className="confetti-piece"
          style={{ left: p.left, top: "30%", background: p.color, animationDelay: p.delay, width: p.size, height: p.size, borderRadius: p.borderRadius }}
        />
      ))}
    </>
  );
}

function Stars() {
  const stars = ["✦", "✧", "⋆", "✦", "✧"];
  return (
    <>
      {stars.map((s, i) => (
        <div
          key={i}
          className="star"
          style={{
            top: `${10 + i * 16}%`,
            left: i % 2 === 0 ? `${5 + i * 4}%` : `${85 - i * 4}%`,
            animationDuration: `${2 + i * 0.7}s`,
            animationDelay: `${i * 0.4}s`,
            opacity: 0.3,
            color: confettiColors[i],
          }}
        >
          {s}
        </div>
      ))}
    </>
  );
}

function ScoreRing({ score, color1, color2 }) {
  const r = 54;
  const circ = 2 * Math.PI * r;
  const dash = circ * (score / 100);
  return (
    <div className="score-ring">
      <svg width="140" height="140" viewBox="0 0 140 140">
        <circle className="score-ring-track" cx="70" cy="70" r={r} />
        <circle
          className="score-ring-fill"
          cx="70" cy="70" r={r}
          stroke={`url(#grad)`}
          strokeDasharray={`${dash} ${circ}`}
        />
        <defs>
          <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={color1} />
            <stop offset="100%" stopColor={color2} />
          </linearGradient>
        </defs>
      </svg>
      <div className="score-center">
        <span className="score-num" style={{ color: color1 }}>{score}</span>
        <span className="score-max">/ 100</span>
      </div>
    </div>
  );
}

function HomeScreen({ onNavigate }) {
  return (
    <div className="screen home-screen">
      <Stars />
      <div className="status-bar">
        <span>9:41</span>
        <span>⬡ SpeakAI</span>
        <span>🔋 88%</span>
      </div>

      <div className="greeting-section">
        <div className="greeting-row">
          <div>
            <div className="greeting-label">Good morning! 🌤️</div>
            <div className="greeting-name">Hey, <span>Alex!</span></div>
          </div>
          <button className="avatar-btn">🦊</button>
        </div>
      </div>

      <div className="streak-banner">
        <span className="streak-icon">🔥</span>
        <div style={{ flex: 1 }}>
          <div className="streak-count">12 Days</div>
          <div className="streak-label">Keep the streak alive!</div>
        </div>
        <span className="streak-badge">🏆 PRO</span>
      </div>

      <div className="section-title">Choose your mode</div>
      <div className="mode-grid">
        {[
          { cls: "mc-ai", emoji: "🤖", name: "AI Coach", desc: "Real-time feedback", badge: "HOT", badgeCls: "badge-hot" },
          { cls: "mc-chat", emoji: "💬", name: "Free Chat", desc: "Open conversation", badge: null },
          { cls: "mc-story", emoji: "📖", name: "Story Mode", desc: "Role-play scenarios", badge: "NEW", badgeCls: "badge-new" },
          { cls: "mc-battle", emoji: "⚔️", name: "Word Battle", desc: "VS friends live!", badge: null },
        ].map((m) => (
          <button key={m.name} className={`mode-card ${m.cls}`} onClick={() => onNavigate("practice")}>
            <span className="mode-emoji">{m.emoji}</span>
            <span className="mode-name">{m.name}</span>
            <span className="mode-desc">{m.desc}</span>
            {m.badge && <span className={`mode-badge ${m.badgeCls}`}>{m.badge}</span>}
          </button>
        ))}
      </div>

      <div className="section-title">Today's challenge</div>
      <div className="daily-card" onClick={() => onNavigate("practice")}>
        <div className="daily-icon">☀️</div>
        <div className="daily-content">
          <div className="daily-title">Morning Routine Talk</div>
          <div className="daily-sub">Topic: Daily Life · 5 min</div>
        </div>
        <span className="daily-xp">+50 XP</span>
      </div>

      <div className="progress-section">
        <div className="progress-label">
          <span>Level 12 · Intermediate</span>
          <span style={{ color: "var(--sky)" }}>68%</span>
        </div>
        <div className="progress-bar-bg">
          <div className="progress-bar-fill" style={{ width: "68%" }} />
        </div>
      </div>

      <div style={{ height: 80 }} />
    </div>
  );
}

function PracticeScreen({ onNavigate }) {
  const [recording, setRecording] = useState(false);
  const [showUser, setShowUser] = useState(false);
  const [showScore, setShowScore] = useState(false);
  const [typing, setTyping] = useState(false);

  const handleMic = () => {
    if (!recording) {
      setRecording(true);
      setTimeout(() => {
        setRecording(false);
        setShowUser(true);
        setTyping(true);
        setTimeout(() => {
          setTyping(false);
          setShowScore(true);
        }, 1500);
      }, 2500);
    }
  };

  return (
    <div className="screen practice-screen">
      <div className="top-bar">
        <button className="back-btn" onClick={() => onNavigate("home")}>←</button>
        <span className="top-bar-title">AI Coach 🤖</span>
        <div className="hp-bar">
          {"❤️❤️❤️".split("").map((h, i) => <span key={i} className="hp-heart">{h}</span>)}
        </div>
      </div>

      <div>
        <span className="topic-chip">📌 Daily Routine · Round 2</span>
      </div>

      <div className="ai-bubble-area">
        <div className="ai-avatar">🤖</div>
        <div className="ai-bubble">
          What do you usually do after you <em>wake up</em> in the morning? Tell me about your typical routine! ☀️
        </div>
      </div>

      <div className="hint-pills">
        {["💡 I usually...", "🧹 First, I...", "☕ Then..."].map((h) => (
          <span key={h} className="hint-pill">{h}</span>
        ))}
      </div>

      {showUser && (
        <>
          <div className="user-bubble" style={{ animationDelay: "0s" }}>
            I usually wake up at 7 AM. First, I brush my teeth and then make coffee. ☕
          </div>
          {typing && (
            <div className="ai-bubble-area" style={{ marginBottom: 16 }}>
              <div className="ai-avatar">🤖</div>
              <div className="ai-bubble">
                <div className="typing-dots">
                  <div className="typing-dot" /><div className="typing-dot" /><div className="typing-dot" />
                </div>
              </div>
            </div>
          )}
          {showScore && (
            <div className="score-chips">
              <span className="score-chip sc-green">✅ Fluency 92</span>
              <span className="score-chip sc-blue">🔊 Pronunc. 88</span>
              <span className="score-chip sc-yellow">⚡ Grammar A</span>
            </div>
          )}
        </>
      )}

      <div className="mic-area">
        <div className="mic-wrapper">
          {recording && <div className="mic-ring" />}
          {recording && <div className="mic-ring-2" />}
          <button className={`mic-btn ${recording ? "recording" : ""}`} onClick={handleMic}>
            {recording ? "⏹" : "🎙"}
          </button>
        </div>
        {recording ? (
          <div className="waveform">
            {Array.from({ length: 9 }).map((_, i) => (
              <div key={i} className="wave-bar" />
            ))}
          </div>
        ) : (
          <span className="mic-hint">{showUser ? "Tap to reply" : "Tap to speak"}</span>
        )}
        {showScore && (
          <button
            className="btn-primary"
            style={{ marginTop: 8 }}
            onClick={() => onNavigate("result")}
          >
            Finish Session ✨
          </button>
        )}
      </div>

      <div style={{ height: 80 }} />
    </div>
  );
}

function ResultScreen({ onNavigate }) {
  const [show, setShow] = useState(false);
  useEffect(() => { setTimeout(() => setShow(true), 100); }, []);

  return (
    <div className="screen result-screen" style={{ position: "relative" }}>
      <Confetti show={show} />
      <Stars />

      <div className="result-header">
        <span className="result-emoji">🏆</span>
        <div className="result-title" style={{ color: "var(--lemon)" }}>Amazing!</div>
        <div className="result-sub">You nailed today's practice session</div>
      </div>

      <div className="score-ring-area">
        <ScoreRing score={91} color1="#4FC3F7" color2="#69F0AE" />
      </div>

      <div className="metrics-grid">
        {[
          { val: "92", label: "Fluency", color: "var(--mint)" },
          { val: "88", label: "Pronunc.", color: "var(--sky)" },
          { val: "94", label: "Grammar", color: "var(--lemon)" },
        ].map((m) => (
          <div key={m.label} className="metric-card">
            <div className="metric-val" style={{ color: m.color }}>{m.val}</div>
            <div className="metric-label">{m.label}</div>
          </div>
        ))}
      </div>

      <div className="feedback-card">
        <div className="feedback-title">✦ Coach's Feedback</div>
        <div className="feedback-item">
          <div className="feedback-dot dot-green" />
          <span>Great sentence structure! Your use of "usually" shows confident tense usage. 🎯</span>
        </div>
        <div className="feedback-item">
          <div className="feedback-dot dot-yellow" />
          <span>Try adding more detail: "I make <em style={{ color: "var(--sky)" }}>a strong espresso</em>" sounds more natural.</span>
        </div>
      </div>

      <div className="xp-banner">
        <div className="xp-left">
          <span className="xp-icon">⚡</span>
          <div>
            <div className="xp-val">+75 XP</div>
            <div className="xp-label">Earned this session</div>
          </div>
        </div>
        <div style={{ textAlign: "right" }}>
          <div style={{ fontFamily: "'Fredoka One', cursive", fontSize: 14, color: "var(--mint)" }}>Level Up!</div>
          <div style={{ fontSize: 11, color: "var(--muted)", fontWeight: 700 }}>Lv.12 → 13</div>
        </div>
      </div>

      <div className="action-row">
        <button className="btn-secondary" onClick={() => onNavigate("home")}>🏠 Home</button>
        <button className="btn-primary" onClick={() => onNavigate("practice")}>Next Round →</button>
      </div>

      <div style={{ height: 80 }} />
    </div>
  );
}

const NAV_ITEMS = [
  { icon: "🏠", label: "Home", screen: "home" },
  { icon: "🎙", label: "Practice", screen: "practice" },
  { icon: "📊", label: "Stats", screen: null },
  { icon: "👤", label: "Profile", screen: null },
];

export default function App() {
  const [screen, setScreen] = useState("home");

  const navigate = (s) => setScreen(s);

  return (
    <>
      <style>{style}</style>
      <div style={{ minHeight: "100vh", background: "#0D0E1E", display: "flex", alignItems: "center", justifyContent: "center", padding: "24px" }}>
        <div className="app-shell">
          <div className="bg-orbs">
            <div className="orb orb-1" />
            <div className="orb orb-2" />
            <div className="orb orb-3" />
          </div>

          {screen === "home" && <HomeScreen onNavigate={navigate} />}
          {screen === "practice" && <PracticeScreen onNavigate={navigate} />}
          {screen === "result" && <ResultScreen onNavigate={navigate} />}

          <div className="nav-bar">
            {NAV_ITEMS.map((n) => (
              <div
                key={n.label}
                className={`nav-item ${screen === n.screen ? "active" : ""}`}
                onClick={() => n.screen && navigate(n.screen)}
              >
                <div className="nav-icon">{n.icon}</div>
                <span className="nav-label">{n.label}</span>
                {screen === n.screen && <div className="nav-dot" />}
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
