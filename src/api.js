const API_URL = "https://api.anthropic.com/v1/messages";

function getKey() {
  try {
    const stored = localStorage.getItem("deehr_api_key");
    if (stored && stored !== "null" && stored !== "undefined" && stored !== '""') {
      const parsed = JSON.parse(stored);
      if (parsed) return parsed;
    }
  } catch {}
  try {
    return import.meta.env.VITE_ANTHROPIC_KEY;
  } catch {
    return null;
  }
}

async function callClaude(system, userMsg) {
  const key = getKey();
  if (!key) throw new Error("VITE_ANTHROPIC_KEY not set in .env");
  const res = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": key,
      "anthropic-version": "2023-06-01"
    },
    body: JSON.stringify({
      model: "claude-sonnet-4-20250514",
      max_tokens: 4096,
      system,
      messages: [{ role: "user", content: userMsg }]
    })
  });
  if (!res.ok) {
    const err = await res.text();
    throw new Error(`API error ${res.status}: ${err}`);
  }
  const data = await res.json();
  return data.content[0].text;
}

export async function screenCV(cvText, jobRole, skills) {
  const system = `You are a senior HR tech analyst. Analyze the CV against the job role and return ONLY valid JSON (no markdown, no code fences):
{
  "name": "extracted name",
  "nameAr": "الاسم بالعربية (transliterate if needed)",
  "role": "detected role",
  "score": <overall match percent 0-100>,
  "exp": "years summary",
  "salary": "estimated salary range",
  "education": "highest education",
  "languages": ["language entries"],
  "skills": ["all detected skills"],
  "certifications": ["detected certs"],
  "companies": ["past companies"],
  "strengths": ["3-4 key strengths"],
  "weaknesses": ["2-3 gaps or weaknesses"],
  "verdict": "detailed 2-sentence assessment in English",
  "verdictAr": "نفس التقييم بالعربية"
}`;
  const msg = `CV Content:\n${cvText}\n\nJob Role: ${jobRole}\nRequired Skills: ${skills || "Not specified"}\n\nAnalyze this CV against the role and return the JSON.`;
  return JSON.parse(await callClaude(system, msg));
}

export async function analyzeCandidates(job, candidates) {
  const system = `You are a senior HR tech analyst. Analyze ALL candidates against a job role.
Return ONLY valid JSON array (no markdown, no code fences) where each element matches a candidate by id:
[
  {
    "id": <number, matches input candidate id>,
    "score": <overall match 0-100>,
    "match": ["skills that match the job requirements"],
    "missing": ["required skills the candidate lacks"],
    "verdict": "2-sentence assessment in English",
    "verdictAr": "نفس التقييم بالعربية"
  }
]
Be thorough and fair. Scores should follow a realistic distribution — rarely 95+ unless truly exceptional.`;

  const candidateData = candidates.map(c => ({
    id: c.id, name: c.name, skills: c.skills,
    exp: c.exp, education: c.education, company: c.company,
    role: c.role, location: c.location
  }));

  const msg = `JOB: ${job.title}
DEPARTMENT: ${job.dept}
SALARY: ${job.salary}
TYPE: ${job.type}
LOCATION: ${job.location}

CANDIDATES (${candidateData.length}):
${JSON.stringify(candidateData, null, 2)}

Analyze each candidate's fit for this job. Return the JSON array.`;

  return JSON.parse(await callClaude(system, msg));
}

export async function generateJD(prompt) {
  const system = `You are a senior HR job description writer for the MENA region. Return ONLY valid JSON (no markdown, no code fences):
{
  "title": "job title in English",
  "titleAr": "المسمى الوظيفي بالعربية",
  "dept": "department",
  "seniority": "seniority level with years",
  "salary": "salary range in EGP (market-appropriate for Egypt)",
  "salaryNote": "brief market benchmark note",
  "type": "employment type, location",
  "summary": "3-4 sentence role summary in English",
  "summaryAr": "نفس الملخص بالعربية",
  "responsibilities": ["6-8 bullet points"],
  "requirements": ["5-7 bullet points"],
  "skills": ["8-12 key skills"],
  "seoTags": ["5-7 SEO tags in English and Arabic"]
}`;
  const msg = `Generate a complete bilingual (English/Arabic) job description for: "${prompt}". Market: Egypt/MENA.`;
  return JSON.parse(await callClaude(system, msg));
}
