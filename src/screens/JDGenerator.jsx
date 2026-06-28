import { useState } from "react";
import { C } from '../constants.js';
import { Card, AIPill, Badge, Btn, Spinner } from '../components.jsx';

const DEMO_JD = {
  title:"Senior Backend Engineer", titleAr:"مهندس باك اند أول",
  dept:"Engineering", seniority:"Senior (5–8 yrs)",
  salary:"30,000–40,000 EGP / month",
  salaryNote:"Based on Cairo market benchmarks Q1 2025",
  type:"Full-time · On-site · Cairo",
  summary:"We are seeking an experienced Senior Backend Engineer to join our Cairo-based engineering team. You will own core API services, mentor junior engineers, and drive architectural decisions in a fast-paced product environment scaling across Egypt and MENA.",
  summaryAr:"نحن نبحث عن مهندس باك اند أول لينضم إلى فريقنا الهندسي في القاهرة. ستتولى خدمات API الأساسية وتوجيه المهندسين المبتدئين وقيادة القرارات المعمارية.",
  responsibilities:["Design, build, and maintain scalable REST and GraphQL APIs serving 1M+ users","Own database architecture and query optimization (PostgreSQL, Redis)","Collaborate with product and frontend teams on system design","Mentor 2–3 junior engineers and conduct thorough code reviews","Ensure 99.9% uptime and performance across all services","Drive technical roadmap planning with the CTO"],
  requirements:["5+ years of backend engineering experience","Strong proficiency in Node.js or Python (we use both)","Hands-on experience with cloud platforms (AWS / GCP)","Solid understanding of Docker and container orchestration","Excellent communication in Arabic and English","Experience with high-traffic consumer products"],
  skills:["Node.js","PostgreSQL","AWS","Docker","Redis","REST API","GraphQL","TypeScript"],
  seoTags:["backend engineer Egypt","senior developer Cairo","Node.js jobs MENA","مهندس سيرفر مصر"],
};

export default function JDGenerator({ lang }) {
  const ar = lang === "ar";
  const [prompt, setPrompt] = useState("");
  const [generating, setGenerating] = useState(false);
  const [jd, setJd] = useState(null);
  const [view, setView] = useState("en");

  const generate = async () => {
    if (!prompt.trim()) return;
    setGenerating(true);
    await new Promise(r => setTimeout(r, 2500));
    setJd(DEMO_JD);
    setGenerating(false);
  };

  const quickPrompts = [
    "Senior Full Stack Engineer, React + Node, Cairo startup, 5yrs",
    "Product Manager, B2B SaaS, Arabic speaker, Cairo or remote",
    "Data Scientist, ML/AI focus, fintech background, Egypt",
    "Flutter Mobile Engineer, 3+ yrs, healthcare app",
  ];

  return (
    <div style={{ padding:"16px 16px 100px" }}>
      <div style={{ marginBottom:20 }}>
        <h1 style={{ color:C.text, fontSize:22, fontWeight:800, margin:0 }}>{ar?"مولّد الوصف الوظيفي":"JD Generator"}</h1>
        <p style={{ color:C.textMuted, fontSize:12, marginTop:3 }}>{ar?"وصف وظيفي كامل من جملة واحدة":"Full bilingual JD from one prompt"}</p>
      </div>

      {!jd && (
        <>
          <Card style={{ padding:16, marginBottom:12 }}>
            <div style={{ color:C.textMuted, fontSize:11, textTransform:"uppercase", letterSpacing:"0.08em", marginBottom:10 }}>{ar?"صف الدور الوظيفي":"Describe the role"}</div>
            <textarea value={prompt} onChange={e=>setPrompt(e.target.value)}
              placeholder={ar?"مثال: مهندس باك اند أول، Node.js، القاهرة، ٥ سنوات...":"e.g. Senior backend engineer, Cairo startup, Node.js, AWS, 5+ yrs..."}
              style={{ width:"100%", minHeight:90, background:C.surface, border:`1px solid ${C.border}`, borderRadius:8, color:C.text, fontSize:13, padding:"10px 12px", resize:"none", outline:"none", boxSizing:"border-box", lineHeight:1.6, direction:ar?"rtl":"ltr" }}
            />
            <div style={{ display:"flex", gap:8, marginTop:10, flexWrap:"wrap" }}>
              {[["Market","Egypt / Cairo"],["Output","Arabic + English"],["Format","SEO-ready"],["Salary","Auto-estimate"]].map(([k,v])=>(
                <div key={k} style={{ background:C.surface, border:`1px solid ${C.border}`, borderRadius:6, padding:"4px 10px" }}>
                  <span style={{ color:C.textMuted, fontSize:9, textTransform:"uppercase" }}>{k}: </span>
                  <span style={{ color:C.accent, fontSize:10, fontWeight:600 }}>{v}</span>
                </div>
              ))}
            </div>
          </Card>

          <div style={{ marginBottom:16 }}>
            <div style={{ color:C.textMuted, fontSize:11, marginBottom:8 }}>{ar?"أمثلة سريعة:":"Quick prompts:"}</div>
            <div style={{ display:"flex", flexDirection:"column", gap:6 }}>
              {quickPrompts.map((p,i)=>(
                <button key={i} onClick={()=>setPrompt(p)} style={{ background:C.card, border:`1px solid ${C.border}`, borderRadius:8, padding:"8px 12px", color:C.textDim, fontSize:11, cursor:"pointer", textAlign:"left" }}>{p}</button>
              ))}
            </div>
          </div>

          <Btn fullWidth variant="primary" onClick={generate} disabled={!prompt.trim() || generating}>
            {generating ? <span style={{ display:"flex", alignItems:"center", justifyContent:"center", gap:8 }}><Spinner size={14}/> Generating...</span> : "✦ Generate JD"}
          </Btn>
        </>
      )}

      {jd && (
        <div style={{ animation:"fadeIn 0.3s ease" }}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:16 }}>
            <AIPill text="AI Generated" />
            <div style={{ display:"flex", gap:6 }}>
              {["en","ar"].map(l=>(
                <button key={l} onClick={()=>setView(l)} style={{ padding:"4px 10px", borderRadius:6, border:`1px solid ${view===l?C.accent:C.border}`, background:view===l?C.accentGlow:"transparent", color:view===l?C.accent:C.textMuted, fontSize:11, fontWeight:700, cursor:"pointer" }}>{l.toUpperCase()}</button>
              ))}
              <button onClick={()=>setJd(null)} style={{ padding:"4px 10px", borderRadius:6, border:`1px solid ${C.border}`, background:"transparent", color:C.textMuted, fontSize:11, cursor:"pointer" }}>↻</button>
            </div>
          </div>

          <Card style={{ padding:20, marginBottom:14 }}>
            <div style={{ color:C.accent, fontSize:10, textTransform:"uppercase", letterSpacing:"0.1em", marginBottom:6 }}>Position</div>
            <div style={{ color:C.text, fontSize:20, fontWeight:800, marginBottom:4, direction:view==="ar"?"rtl":"ltr" }}>{view==="ar"?jd.titleAr:jd.title}</div>
            <div style={{ color:C.textMuted, fontSize:12, marginBottom:12 }}>{jd.type}</div>
            <div style={{ display:"flex", gap:8, flexWrap:"wrap", marginBottom:12 }}>
              <Badge label={jd.seniority} color={C.tealDim} text={C.teal}/>
              <Badge label={jd.salary} color={C.accentGlow} text={C.accent}/>
            </div>
            <p style={{ color:C.textDim, fontSize:13, lineHeight:1.7, direction:view==="ar"?"rtl":"ltr" }}>{view==="ar"?jd.summaryAr:jd.summary}</p>
            <div style={{ color:C.textMuted, fontSize:10, marginTop:6 }}>💰 {jd.salaryNote}</div>
          </Card>

          <Card style={{ padding:16, marginBottom:14 }}>
            <div style={{ color:C.text, fontSize:12, fontWeight:700, textTransform:"uppercase", letterSpacing:"0.08em", marginBottom:12 }}>{ar?"المسؤوليات":"Responsibilities"}</div>
            {jd.responsibilities.map((r,i)=>(
              <div key={i} style={{ display:"flex", gap:10, marginBottom:8 }}>
                <span style={{ color:C.accent, marginTop:3, fontSize:8 }}>◆</span>
                <span style={{ color:C.textDim, fontSize:12, lineHeight:1.6 }}>{r}</span>
              </div>
            ))}
          </Card>

          <Card style={{ padding:16, marginBottom:14 }}>
            <div style={{ color:C.text, fontSize:12, fontWeight:700, textTransform:"uppercase", letterSpacing:"0.08em", marginBottom:12 }}>{ar?"المتطلبات":"Requirements"}</div>
            {jd.requirements.map((r,i)=>(
              <div key={i} style={{ display:"flex", gap:10, marginBottom:8 }}>
                <span style={{ color:C.teal, marginTop:3, fontSize:8 }}>◎</span>
                <span style={{ color:C.textDim, fontSize:12, lineHeight:1.6 }}>{r}</span>
              </div>
            ))}
          </Card>

          <Card style={{ padding:16, marginBottom:14 }}>
            <div style={{ color:C.textMuted, fontSize:10, textTransform:"uppercase", letterSpacing:"0.08em", marginBottom:8 }}>Skills</div>
            <div style={{ display:"flex", gap:6, flexWrap:"wrap", marginBottom:14 }}>
              {jd.skills.map(s=><span key={s} style={{ background:C.border, color:C.textDim, fontSize:11, padding:"3px 10px", borderRadius:6 }}>{s}</span>)}
            </div>
            <div style={{ color:C.textMuted, fontSize:10, textTransform:"uppercase", letterSpacing:"0.08em", marginBottom:8 }}>SEO Tags</div>
            <div style={{ display:"flex", gap:6, flexWrap:"wrap" }}>
              {jd.seoTags.map(t=><span key={t} style={{ background:C.tealDim, color:C.teal, fontSize:10, padding:"3px 10px", borderRadius:99 }}>#{t}</span>)}
            </div>
          </Card>

          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10 }}>
            <Btn fullWidth variant="primary" onClick={()=>{}}>Publish Job</Btn>
            <Btn fullWidth variant="secondary" onClick={()=>{}}>Copy Text</Btn>
          </div>
        </div>
      )}
    </div>
  );
}
