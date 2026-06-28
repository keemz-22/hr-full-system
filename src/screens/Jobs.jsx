import { useState } from "react";
import { C, JOBS } from '../constants.js';
import { Card, Badge, ScoreBar, StatusBadge, AIPill, Btn } from '../components.jsx';

export default function Jobs({ lang }) {
  const ar = lang === "ar";
  const [selected, setSelected] = useState(null);

  if (selected) {
    const j = selected;
    return (
      <div style={{ padding:"16px 16px 100px", animation:"fadeIn 0.25s ease" }}>
        <button onClick={()=>setSelected(null)} style={{ display:"flex", alignItems:"center", gap:6, background:"none", border:"none", color:C.accent, fontSize:13, fontWeight:600, cursor:"pointer", marginBottom:16, padding:0 }}>
          ← {ar?"العودة":"Back"}
        </button>
        <div style={{ marginBottom:20 }}>
          <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:6 }}>
            <StatusBadge status={j.status}/>
            {j.urgent && <Badge label="Urgent" color={C.redDim} text={C.red}/>}
          </div>
          <h1 style={{ color:C.text, fontSize:22, fontWeight:800, margin:0 }}>{ar?j.titleAr:j.title}</h1>
          <div style={{ color:C.textMuted, fontSize:12, marginTop:4 }}>{ar?j.deptAr:j.dept} · {j.location} · {j.type}</div>
          <div style={{ color:C.accent, fontSize:13, fontWeight:600, marginTop:4 }}>{j.salary}</div>
        </div>

        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:10, marginBottom:20 }}>
          {[[ar?"المتقدمون":"Applicants",j.applicants,C.text],[ar?"مختارون":"Shortlisted",j.shortlisted,C.green],[ar?"نُشر":"Posted",j.posted,C.textDim]].map(([k,v,col])=>(
            <div key={k} style={{ background:C.card, border:`1px solid ${C.border}`, borderRadius:12, padding:"12px", textAlign:"center" }}>
              <div style={{ color:col, fontSize:22, fontWeight:800, fontFamily:"monospace", marginBottom:4 }}>{v}</div>
              <div style={{ color:C.textMuted, fontSize:10, textTransform:"uppercase", letterSpacing:"0.08em" }}>{k}</div>
            </div>
          ))}
        </div>

        <div style={{ background:C.accentGlow, border:`1px solid ${C.accentBorder}`, borderRadius:12, padding:"14px 16px", marginBottom:16 }}>
          <div style={{ color:C.accent, fontSize:10, fontWeight:700, textTransform:"uppercase", marginBottom:6 }}>✦ AI Insights</div>
          <div style={{ color:C.textDim, fontSize:13, lineHeight:1.6 }}>
            {ar
              ? `${j.applicants} متقدم · تم اختيار ${j.shortlisted} بواسطة الذكاء الاصطناعي · معدل الاختيار ${Math.round(j.shortlisted/j.applicants*100)}% · متوقع الإغلاق خلال 12 يوم`
              : `${j.applicants} applicants · ${j.shortlisted} AI-shortlisted · ${Math.round(j.shortlisted/j.applicants*100)}% selection rate · Estimated close in 12 days`
            }
          </div>
        </div>

        <div style={{ display:"flex", gap:10 }}>
          <Btn fullWidth variant="primary" onClick={()=>{}}>View Applicants</Btn>
          <Btn variant="secondary" onClick={()=>{}} style={{ whiteSpace:"nowrap" }}>Edit Job</Btn>
        </div>
      </div>
    );
  }

  return (
    <div style={{ padding:"16px 16px 100px" }}>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:20 }}>
        <div>
          <h1 style={{ color:C.text, fontSize:22, fontWeight:800, margin:0 }}>{ar?"الوظائف":"Job Posts"}</h1>
          <p style={{ color:C.textMuted, fontSize:12, marginTop:3 }}>{JOBS.length} positions open</p>
        </div>
        <Btn variant="ghost" onClick={()=>{}} style={{ padding:"8px 14px", fontSize:12 }}>+ New Job</Btn>
      </div>

      <Card>
        {JOBS.map((job,i)=>(
          <div key={job.id} onClick={()=>setSelected(job)} style={{ padding:"16px", borderBottom:i<JOBS.length-1?`1px solid ${C.border}`:"none", cursor:"pointer" }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:8 }}>
              <div style={{ flex:1 }}>
                <div style={{ display:"flex", alignItems:"center", gap:6, marginBottom:4, flexWrap:"wrap" }}>
                  <span style={{ color:C.text, fontSize:14, fontWeight:700 }}>{ar?job.titleAr:job.title}</span>
                  {job.urgent&&<Badge label="🔴 Urgent" color={C.redDim} text={C.red}/>}
                  <StatusBadge status={job.status}/>
                </div>
                <div style={{ color:C.textMuted, fontSize:11 }}>{ar?job.deptAr:job.dept} · {job.location}</div>
              </div>
              <div style={{ color:C.accent, fontSize:12, flexShrink:0, marginLeft:8 }}>›</div>
            </div>

            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:8 }}>
              <span style={{ color:C.accent, fontSize:12, fontWeight:600 }}>{job.salary}</span>
              <span style={{ color:C.textMuted, fontSize:11 }}>{job.posted}</span>
            </div>

            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:8 }}>
              <div style={{ background:C.surface, borderRadius:8, padding:"8px 10px", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                <span style={{ color:C.textMuted, fontSize:11 }}>Applicants</span>
                <span style={{ color:C.text, fontSize:14, fontWeight:700 }}>{job.applicants}</span>
              </div>
              <div style={{ background:C.greenDim, borderRadius:8, padding:"8px 10px", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                <span style={{ color:C.green, fontSize:11 }}>Shortlisted</span>
                <span style={{ color:C.green, fontSize:14, fontWeight:700 }}>{job.shortlisted}</span>
              </div>
            </div>
          </div>
        ))}
      </Card>
    </div>
  );
}
