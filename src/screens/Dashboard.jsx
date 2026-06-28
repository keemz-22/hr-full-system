import { C, CANDIDATES, JOBS } from '../constants.js';
import { Card, Badge, ScoreBar, StatusBadge, AIPill } from '../components.jsx';

const kpis = [
  { label:"Active Jobs",    value:"12",  delta:"+3",  color: C.accent },
  { label:"Applicants",     value:"284", delta:"+47", color: C.teal },
  { label:"Shortlisted",    value:"38",  delta:"+12", color: C.green },
  { label:"Avg Hire Time",  value:"18d", delta:"-3d", color: C.blue },
  { label:"Offer Accept",   value:"74%", delta:"+8%", color: C.purple },
  { label:"AI Accuracy",    value:"91%", delta:"Q1",  color: C.green },
];

export default function Dashboard({ lang, setTab }) {
  const ar = lang === "ar";
  return (
    <div style={{ padding:"16px 16px 100px" }}>
      <div style={{ marginBottom:20 }}>
        <div style={{ marginBottom:8 }}><AIPill text="TWAAI Intelligence Active" /></div>
        <h1 style={{ color:C.text, fontSize:22, fontWeight:800, margin:0, direction:ar?"rtl":"ltr" }}>
          {ar?"لوحة التحكم":"Recruitment Dashboard"}
        </h1>
        <p style={{ color:C.textMuted, fontSize:12, marginTop:3 }}>
          {ar?"مصر والشرق الأوسط — مباشر":"Egypt & MENA — Live Pipeline"}
        </p>
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:8, marginBottom:20 }}>
        {kpis.map((k, i) => (
          <div key={i} style={{ background:C.card, border:`1px solid ${C.border}`, borderRadius:12, padding:"12px" }}>
            <div style={{ color:C.textMuted, fontSize:9, textTransform:"uppercase", letterSpacing:"0.08em", marginBottom:6 }}>{k.label}</div>
            <div style={{ color:k.color, fontSize:20, fontWeight:800, fontFamily:"monospace", lineHeight:1, marginBottom:4 }}>{k.value}</div>
            <div style={{ color:C.green, fontSize:10, fontWeight:600, background:C.greenDim, padding:"2px 6px", borderRadius:99, display:"inline-block" }}>{k.delta}</div>
          </div>
        ))}
      </div>

      <div style={{ marginBottom:16 }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:12 }}>
          <span style={{ color:C.text, fontSize:14, fontWeight:700 }}>{ar?"الوظائف النشطة":"Active Jobs"}</span>
          <button onClick={()=>setTab("jobs")} style={{ background:"none", border:"none", color:C.accent, fontSize:12, fontWeight:600, cursor:"pointer" }}>{ar?"عرض الكل":"See all"}</button>
        </div>
        <Card>
          {JOBS.slice(0,4).map((job,i)=>(
            <div key={job.id} style={{ padding:"13px 16px", borderBottom:i<3?`1px solid ${C.border}`:"none" }}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
                <div style={{ flex:1 }}>
                  <div style={{ display:"flex", alignItems:"center", gap:6, marginBottom:2 }}>
                    <span style={{ color:C.text, fontSize:13, fontWeight:600 }}>{ar?job.titleAr:job.title}</span>
                    {job.urgent&&<Badge label="Urgent" color={C.redDim} text={C.red}/>}
                  </div>
                  <span style={{ color:C.textMuted, fontSize:11 }}>{ar?job.deptAr:job.dept} · {job.posted}</span>
                </div>
                <div style={{ textAlign:"right" }}>
                  <div style={{ color:C.text, fontSize:13, fontWeight:700 }}>{job.applicants}</div>
                  <div style={{ color:C.textMuted, fontSize:10 }}>applicants</div>
                </div>
              </div>
              <div style={{ marginTop:8 }}><ScoreBar score={Math.round(job.shortlisted/job.applicants*100)}/></div>
            </div>
          ))}
        </Card>
      </div>

      <div>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:12 }}>
          <span style={{ color:C.text, fontSize:14, fontWeight:700 }}>{ar?"أبرز المرشحين":"Top Candidates"}</span>
          <button onClick={()=>setTab("candidates")} style={{ background:"none", border:"none", color:C.accent, fontSize:12, fontWeight:600, cursor:"pointer" }}>{ar?"عرض الكل":"See all"}</button>
        </div>
        <Card>
          {CANDIDATES.filter(c=>c.status==="shortlisted").slice(0,3).map((c,i,arr)=>(
            <div key={c.id} style={{ padding:"12px 16px", borderBottom:i<arr.length-1?`1px solid ${C.border}`:"none", display:"flex", alignItems:"center", gap:12 }}>
              <div style={{ width:36, height:36, borderRadius:"50%", background:`linear-gradient(135deg,${C.accentDim},${C.teal})`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:14, fontWeight:700, color:"#fff", flexShrink:0 }}>{c.name.charAt(0)}</div>
              <div style={{ flex:1, minWidth:0 }}>
                <div style={{ color:C.text, fontSize:13, fontWeight:600 }}>{ar?c.nameAr:c.name} {c.flag}</div>
                <div style={{ color:C.textMuted, fontSize:11 }}>{ar?c.roleAr:c.role}</div>
              </div>
              <div style={{ minWidth:80 }}><ScoreBar score={c.score}/></div>
            </div>
          ))}
        </Card>
      </div>
    </div>
  );
}
