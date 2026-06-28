const PREFIX = "deehr_";
let _id = Date.now();

function get(key) {
  try {
    const raw = localStorage.getItem(PREFIX + key);
    return raw ? JSON.parse(raw) : null;
  } catch { return null; }
}

function set(key, val) {
  try { localStorage.setItem(PREFIX + key, JSON.stringify(val)); }
  catch {}
}

function uid() { return ++_id; }

export const Store = {
  getJobs() {
    return get("jobs") || [];
  },

  addJob(job) {
    const jobs = get("jobs") || [];
    const n = { id: uid(), status: "active", applicants: 0, shortlisted: 0, posted: "Just now", ...job };
    jobs.unshift(n);
    set("jobs", jobs);
    return n;
  },

  updateJob(id, updates) {
    const jobs = get("jobs") || [];
    const idx = jobs.findIndex(j => j.id === id);
    if (idx > -1) {
      jobs[idx] = { ...jobs[idx], ...updates };
      set("jobs", jobs);
    }
  },

  deleteJob(id) {
    const jobs = get("jobs") || [];
    set("jobs", jobs.filter(j => j.id !== id));
  },

  getCandidates() {
    return get("candidates") || [];
  },

  addCandidate(c) {
    const list = get("candidates") || [];
    const n = { id: uid(), status: "new", flag: "🇪🇬", linkedin: false, wuzzuf: false, ...c };
    list.unshift(n);
    set("candidates", list);
    return n;
  },

  updateCandidateStatus(id, status) {
    const list = get("candidates") || [];
    const idx = list.findIndex(c => c.id === id);
    if (idx > -1) {
      list[idx].status = status;
      set("candidates", list);
    }
  },

  getApiKey() {
    return get("api_key") || "";
  },

  setApiKey(key) {
    set("api_key", key);
  },

  clearAll() {
    const keys = Object.keys(localStorage).filter(k => k.startsWith(PREFIX) && k !== PREFIX + "api_key");
    keys.forEach(k => localStorage.removeItem(k));
  },
};
