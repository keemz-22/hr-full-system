import { useState } from "react";
import { C } from '../constants.js';
import { Card, AIPill, ScoreGauge, Btn, Spinner } from '../components.jsx';

const DEMO_RESULT = {
  name:"Ahmed Hassan", nameAr:"أحمد حسن",
  role:"Senior Backend Engineer",
  score:91, exp:"6 years", salary:"32,000–38,000 EGP",
  education:"B.Sc. Computer Science — Cairo University",
  languages:["Arabic (Native)","English (Fluent)"],
  skills:["Node.js","PostgreSQL","AWS","Docker","Redis","Express.js","TypeScript"],
  certifications:["AWS Solutions Architect","MongoDB Certified Developer"],
  companies:["Vodafone Egypt","Paymob","Fawry"],
  strengths:["Strong cloud architecture across 3 companies","5+ production Node.js systems","AWS certified with hands-on experience"],
  weaknesses:["No Kubernetes experience mentioned","Limited microservices leadership"],
  verdict:"Strong match for Senior Backend role. Recommend fast-tracking to technical interview. Cloud background and certifications are a premium for this position.",
  verdictAr:"تطابق قوي للدور الأول. يُنصح بتسريع الوصول إلى المقابلة التقنية. الخلفية السحابية والشهادات ميزة إضافية لهذا المنصب.",
};

export default function CVScreening({ lang }) {
  const ar = lang === "ar";
  const [step, setStep] = useState("upload");
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState(null);
  const [jobMatch, setJobMatch] = useState(1);
  const jobs = ["Senior Backend Engineer","Product Manager","DevOps Engineer","Flutter Engineer"];

  const analyze = async () => {
    setAnalyzing(true);
    setStep("loading");
    await new Promise(r => setTimeout(r, 2800));
    setResult(DEMO_RESULT);
    setAnalyzing(false);
    setStep("result");
  };

  if (step === "loading") return (
    <div style={{ height:"70vh", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", gap:20, padding:20 }}>
      <Spinner size={48} />
      <div style={{ textAlign:"center" }}>
        <div style={{ color:C.text, fontSize:16, fontWeight:700, marginBottom:6 }}>{ar?"جاري تحليل السيرة الذاتية...":"Analyzing CV with AI..."}</div>
        <div style={{ color:C.textMuted, fontSize:12 }}>{ar?"استخراج المهارات والخبرة والتعليم":"Extracting skills, experience, education"}</div>
      </div>
      {["Reading document structure...","Parsing work history...","Matching against job requirements...","Computing AI score..."].map((s,i)=>(
        <div key={i} style={{ display:"flex", alignItems:"center", gap:8 }}>
          <div style={{ width:6, height:6, borderRadius:"50%", background: i < 2 ? C.green : i === 2 ? C.accent : C.textSub, transition:"background 0.5s" }}/>
          <span style={{ color: i < 2 ? C.textDim : C.textSub, fontSize:11 }}>{s}</span>
        </div>
      ))}
    </div>
  );

  if (step === "result" && result) {
    const c = result;
    return (
      <div style={{ padding:"16px 16px 100px", animation:"fadeIn 0.3s ease" }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:16 }}>
          <AIPill text="AI Screen Complete" />
          <button onClick={()=>{setStep("upload");setResult(null);}} style={{ background:"none", border:"none", color:C.textMuted, cursor:"pointer", fontSize:12 }}>↻ {ar?"جديد":"New Screen"}</button>
        </div>

        <Card style={{ padding:20, marginBottom:16 }}>
          <div style={{ display:"flex", alignItems:"center", gap:16, marginBottom:16 }}>
            <div style={{ width:48, height:48, borderRadius:"50%", background:`linear-gradient(135deg,${C.accentDim},${C.teal})`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:20, fontWeight:700, color:"#fff" }}>{c.name.charAt(0)}</div>
            <div style={{ flex:1 }}>
              <div style={{ color:C.text, fontSize:16, fontWeight:800 }}>{ar?c.nameAr:c.name}</div>
              <div style={{ color:C.textMuted, fontSize:12 }}>{c.role}</div>
            </div>
          </div>
          <div style={{ display:"flex", justifyContent:"center", marginBottom:16 }}>
            <ScoreGauge score={c.score} size={120} />
          </div>
          <div style={{ background:C.accentGlow, border:`1px solid ${C.accentBorder}`, borderRadius:10, padding:"12px 14px" }}>
            <div style={{ color:C.accent, fontSize:10, fontWeight:700, textTransform:"uppercase", marginBottom:6 }}>✦ AI Verdict</div>
            <div style={{ color:C.text, fontSize:12, lineHeight:1.6 }}>{ar?c.verdictAr:c.verdict}</div>
          </div>
        </Card>

        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10, marginBottom:16 }}>
          {[[ar?"الخبرة":"Experience",c.exp,C.text],[ar?"الراتب":"Est. Salary",c.salary,C.accent],[ar?"التعليم":"Education",c.education,C.text],[ar?"اللغات":"Languages",c.languages.join(", "),C.teal]].map(([k,v,col])=>(
            <div key={k} style={{ background:C.card, border:`1px solid ${C.border}`, borderRadius:10, padding:"10px 12px" }}>
              <div style={{ color:C.textMuted, fontSize:9, textTransform:"uppercase", letterSpacing:"0.08em", marginBottom:4 }}>{k}</div>
              <div style={{ color:col, fontSize:11, fontWeight:600, lineHeight:1.4 }}>{v}</div>
            </div>
          ))}
        </div>

        <Card style={{ padding:16, marginBottom:12 }}>
          <div style={{ color:C.textMuted, fontSize:10, textTransform:"uppercase", letterSpacing:"0.08em", marginBottom:10, fontWeight:700 }}>{ar?"الشهادات":"Certifications"}</div>
          {c.certifications.map((cert,i)=>(
            <div key={i} style={{ display:"flex", alignItems:"center", gap:8, marginBottom:i<c.certifications.length-1?8:0 }}>
              <span style={{ color:C.accent }}>◆</span>
              <span style={{ color:C.textDim, fontSize:12 }}>{cert}</span>
            </div>
          ))}
        </Card>

        <Card style={{ padding:16, marginBottom:12 }}>
          <div style={{ color:C.green, fontSize:10, textTransform:"uppercase", letterSpacing:"0.08em", marginBottom:8, fontWeight:700 }}>✓ {ar?"نقاط القوة":"Strengths"}</div>
          {c.strengths.map((s,i)=><div key={i} style={{ color:C.textDim, fontSize:12, marginBottom:4, lineHeight:1.5 }}>{s}</div>)}
          <div style={{ borderTop:`1px solid ${C.border}`, marginTop:12, paddingTop:12 }}>
            <div style={{ color:C.red, fontSize:10, textTransform:"uppercase", letterSpacing:"0.08em", marginBottom:8, fontWeight:700 }}>⚠ {ar?"نقاط الضعف":"Gaps"}</div>
            {c.weaknesses.map((w,i)=><div key={i} style={{ color:C.textMuted, fontSize:12, marginBottom:4 }}>{w}</div>)}
          </div>
        </Card>

        <div style={{ display:"flex", gap:10 }}>
          <Btn fullWidth variant="primary" onClick={()=>{}}>{ar?"إضافة للقائمة القصيرة":"Shortlist Candidate"}</Btn>
          <Btn variant="secondary" onClick={()=>{}} style={{ whiteSpace:"nowrap" }}>Export</Btn>
        </div>
      </div>
    );
  }

  return (
    <div style={{ padding:"16px 16px 100px" }}>
      <div style={{ marginBottom:20 }}>
        <h1 style={{ color:C.text, fontSize:22, fontWeight:800, margin:0 }}>{ar?"فرز السيرة الذاتية":"CV Screening"}</h1>
        <p style={{ color:C.textMuted, fontSize:12, marginTop:3 }}>{ar?"رفع وتحليل ومطابقة بالذكاء الاصطناعي":"Upload · Parse · Match with AI"}</p>
      </div>

      <div onClick={()=>setStep("ready")} style={{ border:`2px dashed ${step==="ready"?C.accent:C.border}`, borderRadius:16, padding:"36px 20px", textAlign:"center", cursor:"pointer", background:step==="ready"?C.accentGlow:"transparent", transition:"all 0.2s", marginBottom:16 }}>
        <div style={{ fontSize:36, marginBottom:12 }}>{step==="ready"?"✅":"⬆"}</div>
        <div style={{ color:C.text, fontSize:14, fontWeight:600, marginBottom:6 }}>
          {step==="ready"?(ar?"تم التحميل — Ahmed_Hassan_CV.pdf":"Loaded — Ahmed_Hassan_CV.pdf"):(ar?"اسقط ملف السيرة هنا":"Drop CV here or tap to upload")}
        </div>
        <div style={{ color:C.textMuted, fontSize:11 }}>PDF, DOCX — up to 10MB</div>
      </div>

      <Card style={{ padding:16, marginBottom:16 }}>
        <div style={{ color:C.textMuted, fontSize:11, textTransform:"uppercase", letterSpacing:"0.1em", marginBottom:12 }}>{ar?"مطابقة مع وظيفة":"Match Against Job"}</div>
        {jobs.map((j,i)=>(
          <div key={i} onClick={()=>setJobMatch(i)} style={{ display:"flex", alignItems:"center", gap:12, padding:"8px 0", borderBottom:i<jobs.length-1?`1px solid ${C.border}`:"none", cursor:"pointer" }}>
            <div style={{ width:18, height:18, borderRadius:"50%", border:`2px solid ${jobMatch===i?C.accent:C.border}`, background:jobMatch===i?C.accent:"transparent", flexShrink:0, transition:"all 0.15s" }}/>
            <span style={{ color:jobMatch===i?C.text:C.textDim, fontSize:13, fontWeight:jobMatch===i?600:400 }}>{j}</span>
          </div>
        ))}
      </Card>

      <Btn fullWidth variant="primary" onClick={analyze} disabled={step!=="ready"}>
        {ar?"✦ تحليل بالذكاء الاصطناعي":"✦ Screen with AI"}
      </Btn>
      <div style={{ textAlign:"center", marginTop:12 }}>
        <button onClick={()=>{setStep("ready"); setTimeout(analyze,100);}} style={{ background:"none", border:"none", color:C.accent, fontSize:12, cursor:"pointer" }}>
          {ar?"تجربة بسيرة تجريبية":"Try with demo CV →"}
        </button>
      </div>
    </div>
  );
}
