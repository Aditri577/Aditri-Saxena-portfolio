export interface ChatMessage {
  id: string;
  sender: 'user' | 'joe';
  text: string;
  timestamp: string;
}

export function generateJoeResponse(userInput: string): string {
  const query = userInput.toLowerCase().trim();

  // Greeting
  if (/^(hi|hello|hey|yo|namaste|hlo|heyy)/i.test(query)) {
    return `Hey there! 👋 I'm JOE, Aditri's personal AI assistant. Ask me anything about her skills, projects, background, or how to get in touch!`;
  }

  // Who is Aditri
  if (/who (is|are)|about (aditri|her)|tell me about/i.test(query)) {
    return `Aditri Saxena is a Computer Science undergraduate at IMS Engineering College, Ghaziabad, specializing in Data Science and Machine Learning. She is passionate about uncovering patterns in data, building predictive models, and engineering intelligent full-stack applications!`;
  }

  // Resume / CV
  if (/resume|cv|biodata|pdf/i.test(query)) {
    return `📄 You can view and download Aditri's verified Resume right here:
👉 /resume/aditri-saxena-resume.pdf

It highlights her coursework in Data Science & ML, projects (SquadUP, Mental Health Predictor), and technical certifications!`;
  }

  // Skills & Tech Stack
  if (/skill|tech|stack|languages|python|sql|java|tools/i.test(query)) {
    return `Aditri's verified technical toolkit:
• Languages: Python, Java (OOP Basics), HTML, CSS
• Data & Libraries: NumPy, Pandas, Matplotlib, Seaborn, Scikit-learn, FastAPI
• ML Concepts: Regression, Classification, EDA, ML Pipelines, SVM
• Tools & Platforms: MySQL, GitHub, VS Code, Jupyter Notebook, MS Excel`;
  }

  // Projects
  if (/project|netflix|mental|squad|work|built|portfolio/i.test(query)) {
    return `Aditri has built impactful projects:
1. 🚀 SquadUP (React, TypeScript, Node.js, Express, MySQL, Gemini API):
   • AI-powered hackathon teammate-matching with collaborative workspaces
   • Proctored skill-assessment engine achieving ~80% AI-matching accuracy
   • Automated project-idea generation via Gemini API.
2. 🧠 Mental Health Predictor (Python, Scikit-learn, FastAPI, Pandas):
   • Educational ML pipeline predicting student wellbeing scores from lifestyle & academic stress factors
   • Served through high-performance FastAPI backend.
3. 📊 Netflix Data Analysis (Python, Pandas, Matplotlib):
   • Deep exploratory data analysis on 8,000+ titles uncovering genres, ratings, and release patterns.`;
  }

  // Education & College
  if (/education|college|degree|ims|study|branch|university/i.test(query)) {
    return `Aditri is pursuing her B.Tech in Computer Science Engineering (specializing in Data Science & Machine Learning) at IMS Engineering College, Ghaziabad (2024–2028).`;
  }

  // Experience, Leadership & Community
  if (/experience|leadership|community|ambassador|role|position|tech triumphs/i.test(query)) {
    return `Aditri's leadership & community roles:
• 🌟 Google Student Ambassador — Gemini (2026)
• 🚀 Vice President of Technology — Tech Triumphs (IMS Engineering College)
• 💻 Event Manager — HackerRank Campus Crew`;
  }

  // Achievements & Certifications
  if (/achievement|hackathon|certificate|award|badge|leetcode|rank|geeksforgeeks/i.test(query)) {
    return `Her verified milestones & coding profiles:
🏆 Semi-Finalist at RIFT Hackathon by PW National
📜 HackerRank Problem Solving & Python (Basic) Certifications
📚 Infosys Springboard Data Science Certified
🔥 LeetCode (aditri_saxena): 50 Days Badge & 1 Month Badge
💻 GeeksforGeeks: aditrisa6tqs`;
  }

  // Contact & Socials
  if (/contact|email|phone|call|hire|reach|linkedin|github|connect/i.test(query)) {
    return `You can connect with Aditri directly:
✉️ Email: aditrisaxena9a@gmail.com
📞 Phone: +91 9520328226
💼 LinkedIn: linkedin.com/in/aditri-saxena-5713a1320/
🐙 GitHub: github.com/Aditri577
📄 Resume: /resume/aditri-saxena-resume.pdf`;
  }

  // Aspirations / Future
  if (/goal|aspiration|future|internship|aim/i.test(query)) {
    return `Aditri aims to grow at the intersection of Data Analytics, AI, and Machine Learning — building reliable predictive models and translating real-world data into actionable impact. She is actively open to internship and collaborative opportunities!`;
  }

  // Fallback
  return `I'm JOE, Aditri's AI companion! You can ask me about:
• "What are her best projects?"
• "Which technical skills does she have?"
• "What are her leadership roles?"
• "How can I contact or hire her?"`;
}
