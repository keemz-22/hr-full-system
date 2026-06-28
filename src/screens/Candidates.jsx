import { useState } from "react";
import { C, CANDIDATES } from '../constants.js';
import { Card, Badge, ScoreBar, ScoreGauge, StatusBadge, AIPill, Btn, Spinner } from '../components.jsx';

export default function Candidates({ lang }) {
  const ar = lang === "ar";
  const [filter, setFilter] = useState("all");
  const [selected, setSelected] = useState(null);

  const filtered = filter === "all" ? CANDIDATES : CANDIDATES.filter(c => c.status === filter);

  if (selected) {
    const c = selected;
    const scoreColor = c.score >= 85 ? C.green : c.score >= 70 ? C.accent : C.red;
    return (
      <div style={{ padding:"16px 16px 100px", animation:"fadeIn 0.25s ease" }}>
        <button onClick={()=>setSelected(null)} style={{ display:"flex", alignItems:"center", gap:6, background:"none", border:"none", color:C.accent, fontSize:13, fontWeight:600, cursor:"pointer", marginBottom:16, padding:0 }}>
          ← {ar?"العودة":"Back"}
        </button>

        <div style={{ display:"flex", alignItems:"center", gap:16, marginBottom:20 }}>
          <div style={{ width:56, height:56, borderRadius:"50%", background:`linear-gradient(135deg,${C.accentDim},${C.purple})`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:22, fontWeight:700, color:"#fff", flexShrink:0 }}>{c.name.charAt(0)}</div>
          <div>
            <div style={{ color:C.text, fontSize:18, fontWeight:800 }}>{ar?c.nameAr:c.name} {c.flag}</div>
            <div style={{ color:C.textMuted, fontSize:12, marginTop:2 }}>{ar?c.roleAr:c.role}</div>
            <div style={{ color:C.textMuted, fontSize:11, marginTop:1 }}>{c.location} · {c.company}</div>
          </div>
        </div>

        <div style={{ display:"flex", justifyContent:"center", marginBottom:20 }}>
          <ScoreGauge score={c.score} size={120} />
        </div>

        <div style={{ background:C.accentGlow, border:`1px solid ${C.accentBorder}`, borderRadius:12, padding:"12px 16px", marginBottom:16 }}>
          <div style={{ color:C.accent, fontSize:10, fontWeight:700, textTransform:"uppercase", letterSpacing:"0.1em", marginBottom:6 }}>✦ AI Verdict</div>
          <div style={{ color:C.text, fontSize:13, lineHeight:1.6 }}>{ar?c.verdictAr:c.verdict}</div>
        </div>

        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10, marginBottom:16 }}>
          {[[ar?"الخبرة":"Experience", c.exp],[ar?"الراتب المتوقع":"Est. Salary", c.salary],[ar?"الشركة":"Company",c.company],[ar?"التعليم":"Education",c.education]].map(([k,v])=>(
            <div key={k} style={{ background:C.card, border:`1px solid ${C.border}`, borderRadius:10, padding:"10px 12px" }}>
              <div style={{ color:C.textMuted, fontSize:9, textTransform:"uppercase", letterSpacing:"0.08em", marginBottom:4 }}>{k}</div>
              <div style={{ color:C.text, fontSize:12, fontWeight:600 }}>{v}</div>
            </div>
          ))}
        </div>

        <div style={{ marginBottom:14 }}>
          <div style={{ color:C.green, fontSize:10, textTransform:"uppercase", letterSpacing:"0.08em", marginBottom:8, fontWeight:700 }}>✓ {ar?"المهارات المتطابقة":"Matched Skills"}</div>
          <div style={{ display:"flex", gap:6, flexWrap:"wrap" }}>
            {c.match.map(s=><span key={s} style={{ background:C.greenDim, color:C.green, fontSize:11, padding:"3px 10px", borderRadius:99, fontWeight:600 }}>{s}</span>)}
          </div>
        </div>

        {c.missing.length > 0 && (
          <div style={{ marginBottom:14 }}>
            <div style={{ color:C.red, fontSize:10, textTransform:"uppercase", letterSpacing:"0.08em", marginBottom:8, fontWeight:700 }}>⚠ {ar?"مهارات مفقودة":"Missing Skills"}</div>
            <div style={{ display:"flex", gap:6, flexWrap:"wrap" }}>
              {c.missing.map(s=><span key={s} style={{ background:C.redDim, color:C.red, fontSize:11, padding:"3px 10px", borderRadius:99, fontWeight:600 }}>{s}</span>)}
            </div>
          </div>
        )}

        <div style={{ marginBottom:14 }}>
          <div style={{ color:C.textMuted, fontSize:10, textTransform:"uppercase", letterSpacing:"0.08em", marginBottom:8, fontWeight:700 }}>{ar?"كل المهارات":"All Skills"}</div>
          <div style={{ display:"flex", gap:6, flexWrap:"wrap" }}>
            {c.skills.map(s=><span key={s} style={{ background:C.border, color:C.textDim, fontSize:11, padding:"3px 10px", borderRadius:6 }}>{s}</span>)}
          </div>
        </div>

        <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:20 }}>
          <div style={{ color:C.textMuted, fontSize:11 }}>Sourced via:</div>
          {c.linkedin&&<Badge label="LinkedIn" color={C.blueDim} text={C.blue}/>}
          {c.wuzzuf&&<Badge label="Wuzzuf" color="rgba(234,179,8,0.1)" text="#EAB308"/>}
        </div>

        <div style={{ display:"flex", gap:10 }}>
          <Btn fullWidth onClick={()=>{}} variant="primary">{ar?"إضافة للقائمة القصيرة":"Shortlist"}</Btn>
          <Btn onClick={()=>{}} variant="secondary" style={{ padding:"10px 16px", whiteSpace:"nowrap" }}>{ar?"جدولة مقابلة":"Interview"}</Btn>
        </div>
      </div>
    );
  }

  return (
    <div style={{ padding:"16px 16px 100px" }}>
      <div style={{ marginBottom:16 }}>
        <h1 style={{ color:C.text, fontSize:22, fontWeight:800, margin:0 }}>{ar?"المرشحون":"Candidates"}</h1>
        <p style={{ color:C.textMuted, fontSize:12, marginTop:3 }}>{CANDIDATES.length} profiles · AI-ranked</p>
      </div>

      <div style={{ display:"flex", gap:6, marginBottom:16, overflowX:"auto", paddingBottom:4 }}>
        {["all","shortlisted","review","rejected"].map(f=>(
          <button key={f} onClick={()=>setFilter(f)} style={{ padding:"6px 14px", borderRadius:99, border:`1px solid ${filter===f?C.accent:C.border}`, background:filter===f?C.accentGlow:"transparent", color:filter===f?C.accent:C.textMuted, fontSize:11, fontWeight:600, cursor:"pointer", whiteSpace:"nowrap", flexShrink:0, textTransform:"capitalize" }}>{f}</button>
        ))}
      </div>

      <Card>
        {filtered.map((c,i)=>(
          <div key={c.id} onClick={()=>setSelected(c)} style={{ padding:"14px 16px", borderBottom:i<filtered.length-1?`1px solid ${C.border}`:"none", cursor:"pointer" }}>
            <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:8 }}>
              <div style={{ width:42, height:42, borderRadius:"50%", background:`linear-gradient(135deg,${C.accentDim},${C.purple})`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:16, fontWeight:700, color:"#fff", flexShrink:0 }}>{c.name.charAt(0)}</div>
              <div style={{ flex:1, minWidth:0 }}>
                <div style={{ display:"flex", alignItems:"center", gap:6, marginBottom:2, flexWrap:"wrap" }}>
                  <span style={{ color:C.text, fontSize:13, fontWeight:700 }}>{ar?c.nameAr:c.name} {c.flag}</span>
                  <StatusBadge status={c.status}/>
                </div>
                <div style={{ color:C.textMuted, fontSize:11 }}>{ar?c.roleAr:c.role} · {c.exp}</div>
              </div>
              <div style={{ color:C.accent, fontSize:10, flexShrink:0 }}>›</div>
            </div>
            <ScoreBar score={c.score}/>
            <div style={{ display:"flex", gap:6, flexWrap:"wrap", marginTop:8 }}>
              {c.skills.slice(0,3).map(s=><span key={s} style={{ background:C.border, color:C.textMuted, fontSize:10, padding:"2px 8px", borderRadius:4 }}>{s}</span>)}
              {c.skills.length > 3 && <span style={{ background:C.border, color:C.textMuted, fontSize:10, padding:"2px 8px", borderRadius:4 }}>+{c.skills.length-3}</span>}
            </div>
          </div>
        ))}
      </Card>
    </div>
  );
}
