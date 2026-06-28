import { C } from '../constants.js';
import { Card } from '../components.jsx';

const funnel = [
  { label:"Applied",     value:284, pct:100 },
  { label:"AI Screened", value:142, pct:50 },
  { label:"Shortlisted", value:38,  pct:13 },
  { label:"Interviewed", value:18,  pct:6  },
  { label:"Offered",     value:7,   pct:2.5},
  { label:"Hired",       value:5,   pct:1.8},
];
const sources = [
  { label:"Wuzzuf.net", value:34, color:C.accent },
  { label:"LinkedIn",   value:28, color:C.blue },
  { label:"Referral",   value:19, color:C.green },
  { label:"Forasna",    value:11, color:C.purple },
  { label:"Direct",     value:8,  color:C.teal },
];
const timeline = [
  { month:"Nov", apps:38 },{ month:"Dec", apps:51 },{ month:"Jan", apps:47 },
  { month:"Feb", apps:63 },{ month:"Mar", apps:58 },{ month:"Apr", apps:84 },
];

export default function Analytics({ lang }) {
  const ar = lang === "ar";
  const maxApps = Math.max(...timeline.map(t=>t.apps));

  return (
    <div style={{ padding:"16px 16px 100px" }}>
      <div style={{ marginBottom:20 }}>
        <h1 style={{ color:C.text, fontSize:22, fontWeight:800, margin:0 }}>{ar?"تحليلات التوظيف":"Hiring Analytics"}</h1>
        <p style={{ color:C.textMuted, fontSize:12, marginTop:3 }}>Q1 2025 · Egypt & MENA</p>
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10, marginBottom:16 }}>
        {[
          { label:ar?"وقت التوظيف":"Time to Hire", value:"18d", delta:"-3d", color:C.teal },
          { label:ar?"دقة الذكاء الاصطناعي":"AI Accuracy",  value:"91%",  delta:"+4%", color:C.green },
          { label:ar?"قبول العروض":"Offer Rate",  value:"74%",  delta:"+8%", color:C.accent },
          { label:ar?"تكلفة التوظيف":"Cost/Hire",  value:"$420", delta:"-15%",color:C.purple },
        ].map((m,i)=>(
          <div key={i} style={{ background:C.card, border:`1px solid ${C.border}`, borderRadius:12, padding:"14px" }}>
            <div style={{ color:C.textMuted, fontSize:9, textTransform:"uppercase", letterSpacing:"0.08em", marginBottom:6 }}>{m.label}</div>
            <div style={{ color:m.color, fontSize:24, fontWeight:800, fontFamily:"monospace", lineHeight:1, marginBottom:4 }}>{m.value}</div>
            <div style={{ color:C.green, fontSize:10, fontWeight:600, background:C.greenDim, padding:"2px 6px", borderRadius:99, display:"inline-block" }}>{m.delta}</div>
          </div>
        ))}
      </div>

      <Card style={{ padding:16, marginBottom:14 }}>
        <div style={{ color:C.text, fontSize:13, fontWeight:700, marginBottom:16 }}>{ar?"قمع التوظيف":"Recruitment Funnel"}</div>
        {funnel.map((f,i)=>(
          <div key={f.label} style={{ marginBottom:10 }}>
            <div style={{ display:"flex", justifyContent:"space-between", marginBottom:5 }}>
              <span style={{ color:C.textDim, fontSize:12 }}>{f.label}</span>
              <span style={{ color:C.text, fontSize:12, fontWeight:700, fontFamily:"monospace" }}>{f.value}</span>
            </div>
            <div style={{ height:24, background:C.border, borderRadius:4, overflow:"hidden" }}>
              <div style={{ width:`${f.pct}%`, height:"100%", background:`linear-gradient(90deg,${C.accent},${C.teal})`, opacity:1-i*0.1, borderRadius:4, display:"flex", alignItems:"center", paddingLeft:8, transition:"width 1s ease" }}>
                {f.pct > 10 && <span style={{ color:"#000", fontSize:9, fontWeight:700 }}>{f.pct}%</span>}
              </div>
            </div>
          </div>
        ))}
      </Card>

      <Card style={{ padding:16, marginBottom:14 }}>
        <div style={{ color:C.text, fontSize:13, fontWeight:700, marginBottom:14 }}>{ar?"مصادر التقديم":"Application Sources"}</div>
        {sources.map((s,i)=>(
          <div key={s.label} style={{ marginBottom:12 }}>
            <div style={{ display:"flex", justifyContent:"space-between", marginBottom:5 }}>
              <span style={{ color:C.textDim, fontSize:12 }}>{s.label}</span>
              <span style={{ color:s.color, fontSize:12, fontWeight:700 }}>{s.value}%</span>
            </div>
            <div style={{ height:6, background:C.border, borderRadius:3, overflow:"hidden" }}>
              <div style={{ width:`${s.value}%`, height:"100%", background:s.color, borderRadius:3, opacity:0.8 }}/>
            </div>
          </div>
        ))}
      </Card>

      <Card style={{ padding:16 }}>
        <div style={{ color:C.text, fontSize:13, fontWeight:700, marginBottom:16 }}>{ar?"التقديمات الشهرية":"Monthly Applications"}</div>
        <div style={{ display:"flex", alignItems:"flex-end", gap:8, height:80 }}>
          {timeline.map((t,i)=>(
            <div key={i} style={{ flex:1, display:"flex", flexDirection:"column", alignItems:"center", gap:4 }}>
              <div style={{ color:C.textMuted, fontSize:9, fontWeight:600 }}>{t.apps}</div>
              <div style={{ width:"100%", background:`linear-gradient(180deg,${C.accent},${C.accentDim})`, borderRadius:"3px 3px 0 0", height:`${(t.apps/maxApps)*64}px`, transition:"height 1s ease" }}/>
              <div style={{ color:C.textMuted, fontSize:9 }}>{t.month}</div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
