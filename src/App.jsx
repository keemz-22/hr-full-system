import { useState, useEffect } from "react";
import { C } from './constants.js';
import Dashboard from './screens/Dashboard.jsx';
import Candidates from './screens/Candidates.jsx';
import CVScreening from './screens/CVScreening.jsx';
import JDGenerator from './screens/JDGenerator.jsx';
import Analytics from './screens/Analytics.jsx';
import Jobs from './screens/Jobs.jsx';

const NAV = [
  { id:"dashboard", icon:"⬡", iconActive:"⬡", label:"Home",       labelAr:"الرئيسية" },
  { id:"jobs",      icon:"◈", iconActive:"◈", label:"Jobs",       labelAr:"الوظائف" },
  { id:"candidates",icon:"◎", iconActive:"◎", label:"Talent",     labelAr:"المواهب" },
  { id:"screening", icon:"◆", iconActive:"◆", label:"Screen",     labelAr:"فرز" },
  { id:"jdgen",     icon:"✦", iconActive:"✦", label:"JD AI",      labelAr:"وصف AI" },
  { id:"analytics", icon:"◉", iconActive:"◉", label:"Analytics",  labelAr:"تحليلات" },
];

function Splash({ onDone }) {
  useEffect(()=>{ const t = setTimeout(onDone, 2200); return ()=>clearTimeout(t); },[]);
  return (
    <div style={{ height:"100vh", background:C.bg, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", gap:20 }}>
      <div style={{ width:80, height:80, background:`linear-gradient(135deg,${C.accent},${C.accentDim})`, borderRadius:24, display:"flex", alignItems:"center", justifyContent:"center", fontSize:36, animation:"pulse 1.5s infinite" }}>⟡</div>
      <div style={{ textAlign:"center" }}>
        <div style={{ color:C.text, fontSize:28, fontWeight:800, letterSpacing:"0.15em" }}>TWAAI</div>
        <div style={{ color:C.textMuted, fontSize:11, letterSpacing:"0.2em", textTransform:"uppercase", marginTop:4 }}>Talent Intelligence · MENA</div>
      </div>
      <div style={{ display:"flex", gap:6, marginTop:16 }}>
        {[0,1,2].map(i=>(
          <div key={i} style={{ width:6, height:6, borderRadius:"50%", background:C.accent, animation:`pulse 1s infinite ${i*0.2}s` }}/>
        ))}
      </div>
    </div>
  );
}

export default function App() {
  const [tab, setTab] = useState("dashboard");
  const [lang, setLang] = useState("en");
  const [loaded, setLoaded] = useState(false);
  const ar = lang === "ar";

  if (!loaded) return <Splash onDone={()=>setLoaded(true)} />;

  const renderScreen = () => {
    switch(tab) {
      case "dashboard":  return <Dashboard lang={lang} setTab={setTab}/>;
      case "jobs":       return <Jobs lang={lang}/>;
      case "candidates": return <Candidates lang={lang}/>;
      case "screening":  return <CVScreening lang={lang}/>;
      case "jdgen":      return <JDGenerator lang={lang}/>;
      case "analytics":  return <Analytics lang={lang}/>;
      default:           return <Dashboard lang={lang} setTab={setTab}/>;
    }
  };

  return (
    <div style={{ height:"100vh", background:C.bg, display:"flex", flexDirection:"column", overflow:"hidden" }}>
      {/* Top bar */}
      <div className="safe-area-top" style={{ background:C.surface, borderBottom:`1px solid ${C.border}`, padding:"10px 16px", display:"flex", justifyContent:"space-between", alignItems:"center", flexShrink:0 }}>
        <div style={{ display:"flex", alignItems:"center", gap:8 }}>
          <div style={{ width:28, height:28, background:`linear-gradient(135deg,${C.accent},${C.accentDim})`, borderRadius:8, display:"flex", alignItems:"center", justifyContent:"center", fontSize:14 }}>⟡</div>
          <div>
            <div style={{ color:C.text, fontSize:13, fontWeight:800, letterSpacing:"0.08em" }}>TWAAI HR</div>
            <div style={{ color:C.textMuted, fontSize:9, letterSpacing:"0.12em" }}>TALENT INTELLIGENCE</div>
          </div>
        </div>
        <div style={{ display:"flex", alignItems:"center", gap:8 }}>
          <div style={{ display:"flex", gap:4 }}>
            {["en","ar"].map(l=>(
              <button key={l} onClick={()=>setLang(l)} style={{ padding:"3px 8px", borderRadius:6, border:`1px solid ${lang===l?C.accent:C.border}`, background:lang===l?C.accentGlow:"transparent", color:lang===l?C.accent:C.textMuted, fontSize:10, fontWeight:700, cursor:"pointer" }}>{l.toUpperCase()}</button>
            ))}
          </div>
          <div style={{ width:30, height:30, borderRadius:"50%", background:`linear-gradient(135deg,${C.accentDim},${C.teal})`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:13, color:"#fff", fontWeight:700 }}>K</div>
        </div>
      </div>

      {/* TWAAI Status Bar */}
      <div style={{ background:"#0D0F14", borderBottom:`1px solid ${C.border}`, padding:"6px 16px", display:"flex", alignItems:"center", gap:8, flexShrink:0 }}>
        <span style={{ color:C.accent, fontSize:10 }}>✦</span>
        <span style={{ color:C.accent, fontSize:10, fontWeight:700, letterSpacing:"0.1em" }}>TWAAI UNLOCKED</span>
        <span style={{ color:C.textSub, fontSize:10 }}>·</span>
        <span style={{ color:C.textMuted, fontSize:10 }}>AI Recruitment Intelligence · Egypt & MENA Edition</span>
        <div style={{ marginLeft:"auto", display:"flex", gap:4 }}>
          <span style={{ background:C.greenDim, color:C.green, fontSize:9, fontWeight:700, padding:"2px 6px", borderRadius:4 }}>LIVE</span>
        </div>
      </div>

      {/* Screen content */}
      <div style={{ flex:1, overflowY:"auto", overflowX:"hidden" }}>
        {renderScreen()}
      </div>

      {/* Bottom Navigation */}
      <div className="safe-area-bottom" style={{ background:C.surface, borderTop:`1px solid ${C.border}`, flexShrink:0 }}>
        <div style={{ display:"flex", justifyContent:"space-around", padding:"8px 0 4px" }}>
          {NAV.map(item=>{
            const active = tab === item.id;
            return (
              <button key={item.id} onClick={()=>setTab(item.id)} style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:3, padding:"6px 10px", background:"none", border:"none", cursor:"pointer", flex:1, maxWidth:70, borderRadius:10, transition:"all 0.15s", position:"relative" }}>
                {active && <div style={{ position:"absolute", top:0, left:"50%", transform:"translateX(-50%)", width:20, height:2, background:C.accent, borderRadius:99 }}/>}
                <span style={{ fontSize:16, color:active?C.accent:C.textSub, transition:"color 0.15s" }}>{item.icon}</span>
                <span style={{ fontSize:9, fontWeight:active?700:400, color:active?C.accent:C.textSub, letterSpacing:"0.04em", transition:"color 0.15s" }}>
                  {ar?item.labelAr:item.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
