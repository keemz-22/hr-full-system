import { C } from './constants.js';

export const Badge = ({ label, color = C.accentDim, text = C.accent, style = {} }) => (
  <span style={{
    background: color, color: text,
    fontSize: 10, fontWeight: 700,
    padding: "2px 8px", borderRadius: 99,
    letterSpacing: "0.05em", textTransform: "uppercase",
    whiteSpace: "nowrap", ...style
  }}>{label}</span>
);

export const ScoreBar = ({ score }) => {
  const color = score >= 85 ? C.green : score >= 70 ? C.accent : C.red;
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
      <div style={{ flex:1, height:4, background:C.border, borderRadius:2, overflow:"hidden" }}>
        <div style={{ width:`${score}%`, height:"100%", background:color, borderRadius:2, transition:"width 0.8s ease" }} />
      </div>
      <span style={{ fontSize:11, fontFamily:"monospace", color, fontWeight:700, minWidth:28 }}>{score}%</span>
    </div>
  );
};

export const ScoreGauge = ({ score, size = 100 }) => {
  const color = score >= 85 ? C.green : score >= 70 ? C.accent : C.red;
  const r = (size / 2) - 8;
  const circ = 2 * Math.PI * r;
  const dash = (score / 100) * circ;
  return (
    <div style={{ position:"relative", width:size, height:size, display:"inline-flex", alignItems:"center", justifyContent:"center" }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ position:"absolute" }}>
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={C.border} strokeWidth="6" />
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth="6"
          strokeDasharray={`${dash} ${circ}`} strokeLinecap="round"
          transform={`rotate(-90 ${size/2} ${size/2})`} />
      </svg>
      <div style={{ textAlign:"center", zIndex:1 }}>
        <div style={{ color, fontSize: size > 90 ? 20 : 14, fontWeight:800, fontFamily:"monospace", lineHeight:1 }}>{score}%</div>
        <div style={{ color:C.textMuted, fontSize:8, marginTop:2 }}>MATCH</div>
      </div>
    </div>
  );
};

export const Card = ({ children, style = {}, onClick }) => (
  <div onClick={onClick} style={{
    background: C.card,
    border: `1px solid ${C.border}`,
    borderRadius: 14,
    overflow: "hidden",
    ...style
  }}>{children}</div>
);

export const SectionHeader = ({ title, sub, action }) => (
  <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:20 }}>
    <div>
      <h1 style={{ color:C.text, fontSize:20, fontWeight:800, margin:0, lineHeight:1.2 }}>{title}</h1>
      {sub && <p style={{ color:C.textMuted, fontSize:12, marginTop:4 }}>{sub}</p>}
    </div>
    {action}
  </div>
);

export const AIPill = ({ text, style = {} }) => (
  <div style={{
    display:"inline-flex", alignItems:"center", gap:6,
    background:C.accentGlow, border:`1px solid ${C.accentBorder}`,
    borderRadius:99, padding:"4px 12px", ...style
  }}>
    <span style={{ color:C.accent, fontSize:11 }}>✦</span>
    <span style={{ color:C.accent, fontSize:11, fontWeight:600 }}>{text}</span>
  </div>
);

export const StatusBadge = ({ status }) => {
  const map = {
    shortlisted: { bg: C.greenDim, text: C.green, label: "Shortlisted" },
    review:      { bg: C.accentGlow, text: C.accent, label: "In Review" },
    rejected:    { bg: C.redDim, text: C.red, label: "Rejected" },
    active:      { bg: C.greenDim, text: C.green, label: "Active" },
    paused:      { bg: C.accentGlow, text: C.accent, label: "Paused" },
  };
  const s = map[status] || map.review;
  return <Badge label={s.label} color={s.bg} text={s.text} />;
};

export const Spinner = ({ size = 24, color = C.accent }) => (
  <div style={{
    width: size, height: size,
    border: `2px solid ${C.border}`,
    borderTop: `2px solid ${color}`,
    borderRadius: "50%",
    animation: "spin 0.8s linear infinite",
    display: "inline-block"
  }} />
);

export const EmptyState = ({ icon, title, sub }) => (
  <div style={{ display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", padding:"60px 20px", textAlign:"center" }}>
    <div style={{ fontSize:48, marginBottom:16, opacity:0.3 }}>{icon}</div>
    <div style={{ color:C.textDim, fontSize:15, fontWeight:600, marginBottom:6 }}>{title}</div>
    {sub && <div style={{ color:C.textMuted, fontSize:12 }}>{sub}</div>}
  </div>
);

export const Btn = ({ children, onClick, variant = "primary", disabled = false, style = {}, fullWidth = false }) => {
  const variants = {
    primary: { background: C.accent, color: "#000", border: "none" },
    secondary: { background: "transparent", color: C.textDim, border: `1px solid ${C.border}` },
    ghost: { background: "transparent", color: C.accent, border: `1px solid ${C.accentBorder}` },
    danger: { background: C.redDim, color: C.red, border: `1px solid rgba(248,113,113,0.2)` },
  };
  const v = variants[variant];
  return (
    <button onClick={onClick} disabled={disabled} style={{
      ...v,
      padding: "10px 18px",
      borderRadius: 10,
      fontSize: 13,
      fontWeight: 700,
      cursor: disabled ? "not-allowed" : "pointer",
      opacity: disabled ? 0.5 : 1,
      transition: "opacity 0.15s",
      width: fullWidth ? "100%" : undefined,
      fontFamily: "inherit",
      ...style
    }}>{children}</button>
  );
};
