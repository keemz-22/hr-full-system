import { useState, useEffect } from "react";
import { C } from '../constants.js';
import { Card, Btn } from '../components.jsx';
import { Store } from '../store.js';

export default function Settings({ lang }) {
  const ar = lang === "ar";
  const [apiKey, setApiKey] = useState("");
  const [showKey, setShowKey] = useState(false);
  const [saved, setSaved] = useState(false);
  const [confirmClear, setConfirmClear] = useState(false);

  useEffect(() => {
    setApiKey(Store.getApiKey());
  }, []);

  const saveKey = () => {
    Store.setApiKey(apiKey.trim());
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const clearData = () => {
    Store.clearAll();
    setConfirmClear(false);
  };

  const keySet = !!apiKey;

  return (
    <div style={{ padding:"16px 16px 100px" }}>
      <div style={{ marginBottom:20 }}>
        <h1 style={{ color:C.text, fontSize:22, fontWeight:800, margin:0 }}>{ar?"الإعدادات":"Settings"}</h1>
      </div>

      <Card style={{ padding:16, marginBottom:14 }}>
        <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:14 }}>
          <div>
            <div style={{ color:C.text, fontSize:13, fontWeight:700 }}>{ar?"مفتاح API":"Anthropic API Key"}</div>
            <div style={{ color:C.textMuted, fontSize:10, marginTop:2 }}>
              {keySet ? (ar?"تم التعيين":"Set") : (ar?"غير معيّن":"Not set")}
              {keySet && <span style={{ color:C.green, marginLeft:4 }}>✓</span>}
            </div>
          </div>
          {keySet && (
            <button onClick={() => { setApiKey(""); Store.setApiKey(""); }} style={{ background:"none", border:"none", color:C.red, fontSize:11, cursor:"pointer", fontFamily:"inherit", textDecoration:"underline" }}>
              {ar?"حذف":"Remove"}
            </button>
          )}
        </div>

        <div style={{ position:"relative" }}>
          <input
            type={showKey ? "text" : "password"}
            value={apiKey}
            onChange={e => setApiKey(e.target.value)}
            placeholder={ar?"الصق مفتاح API الخاص بك":"sk-ant-..."}
            style={{ width:"100%", padding:"10px 40px 10px 12px", background:C.surface, border:`1px solid ${C.border}`, borderRadius:8, color:C.text, fontSize:12, outline:"none", fontFamily:"monospace", boxSizing:"border-box" }}
          />
          <button
            onClick={() => setShowKey(!showKey)}
            style={{ position:"absolute", right:8, top:"50%", transform:"translateY(-50%)", background:"none", border:"none", color:C.textMuted, fontSize:12, cursor:"pointer", fontFamily:"inherit" }}
          >
            {showKey ? (ar?"إخفاء":"Hide") : (ar?"إظهار":"Show")}
          </button>
        </div>

        <div style={{ color:C.textMuted, fontSize:10, marginTop:6, lineHeight:1.4 }}>
          {ar
            ? "مطلوب لتحليل السير الذاتية وتوليد الوصف الوظيفي. يحفظ محلياً فقط."
            : "Required for CV screening and JD generation. Stored locally only."}
        </div>

        <div style={{ marginTop:10 }}>
          <Btn fullWidth onClick={saveKey} disabled={!apiKey.trim()}>
            {saved ? "✓ " + (ar?"تم الحفظ":"Saved") : (ar?"حفظ المفتاح":"Save Key")}
          </Btn>
        </div>
      </Card>

      <Card style={{ padding:16, marginBottom:14 }}>
        <div style={{ color:C.text, fontSize:13, fontWeight:700, marginBottom:6 }}>{ar?"اللغة":"Language"}</div>
        <div style={{ color:C.textMuted, fontSize:10, marginBottom:10 }}>
          {ar?"اللغة الحالية:":"Current:"} {lang === "ar" ? "العربية" : "English"}
        </div>
        <div style={{ color:C.textMuted, fontSize:10 }}>
          {ar
            ? "استخدم الأزرار EN/AR في الشريط العلوي لتغيير اللغة"
            : "Use the EN/AR buttons in the top bar to switch"}
        </div>
      </Card>

      <Card style={{ padding:16, marginBottom:14 }}>
        <div style={{ color:C.text, fontSize:13, fontWeight:700, marginBottom:6 }}>{ar?"حذف البيانات":"Clear Data"}</div>
        <div style={{ color:C.textMuted, fontSize:10, marginBottom:10 }}>
          {ar
            ? "حذف جميع الوظائف والمرشحين ونتائج الفحص"
            : "Remove all jobs, candidates, and screening results"}
        </div>
        {confirmClear ? (
          <div style={{ display:"flex", gap:8 }}>
            <Btn fullWidth variant="danger" onClick={clearData}>
              {ar?"تأكيد الحذف":"Confirm Clear"}
            </Btn>
            <Btn fullWidth variant="secondary" onClick={() => setConfirmClear(false)}>
              {ar?"إلغاء":"Cancel"}
            </Btn>
          </div>
        ) : (
          <Btn fullWidth variant="secondary" onClick={() => setConfirmClear(true)}>
            {ar?"حذف الكل":"Clear All Data"}
          </Btn>
        )}
      </Card>

      <Card style={{ padding:16 }}>
        <div style={{ color:C.text, fontSize:13, fontWeight:700, marginBottom:8 }}>{ar?"حول":"About"}</div>
        <div style={{ display:"flex", justifyContent:"space-between", marginBottom:4 }}>
          <span style={{ color:C.textMuted, fontSize:11 }}>App</span>
          <span style={{ color:C.textDim, fontSize:11 }}>Dee HR</span>
        </div>
        <div style={{ display:"flex", justifyContent:"space-between", marginBottom:4 }}>
          <span style={{ color:C.textMuted, fontSize:11 }}>Version</span>
          <span style={{ color:C.textDim, fontSize:11 }}>1.0.0</span>
        </div>
        <div style={{ display:"flex", justifyContent:"space-between", marginBottom:4 }}>
          <span style={{ color:C.textMuted, fontSize:11 }}>AI</span>
          <span style={{ color:C.textDim, fontSize:11 }}>Claude Sonnet 4</span>
        </div>
        <div style={{ display:"flex", justifyContent:"space-between" }}>
          <span style={{ color:C.textMuted, fontSize:11 }}>{ar?"التخزين":"Storage"}</span>
          <span style={{ color:C.textDim, fontSize:11 }}>Local (this device)</span>
        </div>
      </Card>
    </div>
  );
}
