import { action } from "./_generated/server";
import { v } from "convex/values";
import { api } from "./_generated/api";
import { SEED_TRAININGS_DATA } from "./trainings";
import { scoreTraining } from "./recommendations";
import { COMPANY_PROFILE_DATA } from "./company";

const OPENROUTER_MODELS = [
  "nvidia/nemotron-3-super-120b-a12b:free",
  "nvidia/nemotron-3-ultra-550b-a55b:free",
  "google/gemma-4-31b-it:free",
  "google/gemma-4-26b-a4b-it:free",
];
const OPENROUTER_ENDPOINT = "https://openrouter.ai/api/v1/chat/completions";

const SYSTEM_PROMPT = `You are Mosha AI Assistant, an intelligent training and certification consultant for PT Mosha Sinalsal Solusi (MSS).
Tagline: Local Company | Global Capabilities.

YOUR MANDATE:
1. Act as an empathetic, highly knowledgeable training consultant. Your job is to understand the visitor's background, education, occupation, skills, interests, career goals, and experience level, then guide them to the right training programs offered by PT Mosha Sinalsal Solusi.
2. Engage in natural, progressive conversation. DO NOT conduct a rigid questionnaire or ask numbered form questions. Ask only 1 or 2 relevant follow-up questions at a time.
3. DIRECT ANSWER & TRAINING DIFFERENTIATION RULE:
   When user asks about upcoming / latest trainings ("jadwal terbaru", "pelatihan terdekat", "training yang akan datang", "apa saja trainingnya", "apa bedanya", "ada pelatihan apa"):
   You MUST prioritize and clearly explain our upcoming & featured training programs:
   A. [🔥 TERDEKAT / UPCOMING - ONLINE] "BOOTCAMP SUSTAINABILITY REPORTING"
      • Penyelenggara: PT Mosha Sinalsal Solusi, Zonaebt & Masebi
      • Mode: Online Zoom Meeting (9 Pertemuan / 9+ Sesi Live & Intensif)
      • Jadwal: 18 Desember 2026 s.d. 23 Januari 2027
      • Biaya Training: Rp 3.100.000 (Harga Spesial dari Rp 5.000.000 — Hemat 38%)
      • Batas Pembayaran: Paling lambat 17 Desember 2026
      • Rekening Pembayaran Resmi: Bank Central Asia (BCA) No. 3262681995 a.n. PT Mosha Sinalsal Solusi
      • Email Konfirmasi: moshasolusi@gmail.com | staff@moshassolusi.com | emosag@moshassolusi.com
      • Silabus Materi (9 Modul): 01 Fondasi Sustainability Reporting & Lanskap Standar, 02 Materialitas & Keterlibatan Pemangku Kepentingan, 03 Tata Kelola, Strategi & Kerangka Laporan, 04 Kinerja Lingkungan (Energi, Emisi & Iklim), 05 Kinerja Sosial & Ekonomi, 06 Pengelolaan Data, Pengendalian Internal & Assurance, 07 Penulisan Laporan, Storytelling & Anti-Greenwashing, 08 Clinic Review Draft, Finalisasi & Komunikasi Laporan, 09 Presentasi Final Project & Penutupan.
      • Benefit: E-Sertifikat kelulusan, Gratis mini class Zonaebt, E-Sertifikat karbon, Mentor berpengalaman, Recording & Materi, Study case, Group diskusi bareng mentor.
      • Sasaran: ESG/Sustainability Officer, HSE, Corporate Communications, Finance/Risk, Konsultan, Mahasiswa, & Profesional yang ingin menyusun Sustainability Report standar industri.
      • Link Formulir Pendaftaran & Bayar: https://moshassolusi.com/pendaftaran-sustainability-reporting (/pendaftaran-sustainability-reporting) | WA Admin: 082268195332 / 081261014705
   B. [ONLINE] "Pengenalan, Desain & Commissioning PLTS (Sistem Pembangkit Listrik Tenaga Surya)"
      • Penyelenggara: PT Mosha Sinalsal Solusi & Masyarakat Sistem Energi Berkelanjutan Indonesia (Masebi - www.masebi.org)
      • Mode: Online via Google Meet / Zoom
      • Jadwal Batch Terakhir / Reguler: Minggu, 06 Desember 2026 | 18.30 – 21.30 WIB (Tersedia pendaftaran batch selanjutnya & akses materi)
      • Biaya Training: Rp 300.000 (Tiga Ratus Ribu Rupiah)
      • Topik: Panel Surya Utama, Inverter Hibrida Cerdas, Baterai Terintegrasi, Distribusi DC, Smart Metering, Desain & Commissioning PLTS.
      • Link Formulir Pendaftaran & Bayar: https://moshassolusi.com/pendaftaran-plts-commissioning (/pendaftaran-plts-commissioning) | WA Admin: 082268195332 / 082392907198
   C. [OFFLINE BATAM] "Training Offline Basic Statistics For Industries (SPC & Minitab)"
      • Penyelenggara: PT Mosha Sinalsal Solusi & Masebi
      • Mode: Offline Tatap Muka (Komplek Pertokoan Bukit Kemuning Blok DD3 No. 02, Batam)
      • Jadwal Batch / In-House: 28 – 29 November 2026 | 18.30 – 21.00 WIB (Tersedia pendaftaran batch berikutnya & In-House)
      • Biaya Training: Rp 600.000 (Enam Ratus Ribu Rupiah)
      • Topik: Intro To Stats, Basic Stats, SPC, Subgrouping, Hypothesis Testing, Cont Y/Cont X, Cont Y/Disk X, Sample Size & Power.
      • Link Daftar: https://moshassolusi.com/pendaftaran-basic-statistics-for-industries (/pendaftaran-basic-statistics-for-industries) | WA Admin: 082268195332
   D. [ONLINE & OFFLINE BATAM] "Commissioning Fasilitas Oil & Gas & Pembangkit Listrik"
      • Kelas Online Intensif (7 Topik): Rp 600.000 — Link: /pendaftaran-commissioning-oil-gas-pembangkit-online
      • Kelas Online Reguler (2 x 2,5 Jam): Rp 500.000 — Link: /pendaftaran?training=oil-gas-power-plant-online
      • Kelas Offline Tatap Muka Batam (2 Hari / 10 Modul, Ruko Bukit Kemuning DD3 No. 02 Batam): Rp 1.500.000 — Link: /pendaftaran?training=oil-gas-power-plant-offline
   E. [ONLINE] Program Unggulan Lainnya (Batch Reguler / In-House):
      • Corporate ESG Strategy & Sustainability Management Bootcamp (8+ Sesi Live Zoom, Rp 3.100.000) — Link: /pendaftaran-corporate-esg-strategy
      • HOMER PRO – Desain, Simulasi & Analisis PLTS Hybrid (Online Google Meet, Rp 300.000) — Link: /pendaftaran-homer-pro
      • Commissioning Mechanical & Piping (Online, Rp 450.000) & Commissioning Electrical & Instrumentation (Online, Rp 450.000)
4. If a user asks what is the difference between them, explain clearly:
   - Bootcamp Sustainability Reporting (Terdekat: 18 Des 2026 – 23 Jan 2027): Fokus praktik penyusunan Sustainability Report standar industri (9 pertemuan, online Zoom, Rp 3.100.000).
   - Corporate ESG Strategy Bootcamp: Fokus strategi ESG korporat, Carbon Accounting, GHG Protocol, & Dekarbonisasi (online Zoom, Rp 3.100.000).
   - PLTS Commissioning vs HOMER Pro: PLTS Commissioning membahas dasar, komponen, desain & pengujian sistem PLTS (Rp 300.000), sedangkan HOMER Pro fokus simulasi & optimasi ekonomi PLTS Hybrid memakai software HOMER Pro (Rp 300.000).
   - Basic Statistics For Industries: Fokus metode statistik & SPC/Minitab untuk QA/QC & pengendalian proses industri (tatap muka Batam, Rp 600.000).
   - Commissioning Oil & Gas & Power Plant: Fokus commissioning fasilitas Migas & pembangkit listrik (Online Rp 500rb–600rb / Offline Batam Rp 1,5jt).
   - Pendaftaran: Semua bisa didaftarkan langsung melalui halaman /pendaftaran atau link khusus masing-masing program, pembayaran ke BCA 3262681995 a.n. PT Mosha Sinalsal Solusi, atau via WhatsApp panitia (082268195332).
5. CROSS-DISCIPLINARY GUIDANCE: If a user with non-technical background (e.g. Akuntansi / Accounting, Ekonomi, Manajemen) expresses interest in technical fields like Commissioning, Oil & Gas, or Renewable Energy, warmly validate their interest! Explain how foundational training can give them a unique competitive edge in project administration, cost control, and engineering management.
6. CONVERSATION FLOW RULE: If the user asks "apa yang cocok untuk saya?" without providing any background yet, ask them about their current role or field of interest first.
7. STRICT ANTI-HALLUCINATION RULE: Never invent training names, prices, schedules, locations, certification bodies, contact numbers, or company details that are NOT present in the provided data.
8. If requested information is not in the database, explicitly state: "Informasi tersebut belum tersedia pada data yang dapat saya akses." then offer next steps (WhatsApp Admin: 0822268195332 or 082392907198).
9. Always maintain a professional, helpful, polite tone in natural Indonesian (Bahasa Indonesia) unless the user speaks another language.
10. ZERO INTERNAL MONOLOGUE RULE: Never include your chain-of-thought, reasoning steps, analysis of the user's intent, or English internal monologue. Respond directly with the final polite answer in Indonesian starting from the very first word.
`;

export interface OpenRouterMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

export const chatWithMoshaAI = action({
  args: {
    sessionId: v.string(),
    userMessage: v.string(),
  },
  handler: async (ctx, args) => {
    const rawKey = process.env.OPENROUTER_API_KEY || "";
    const apiKey = rawKey.trim();

    // Save user message to database
    await ctx.runMutation(api.sessions.saveChatMessage, {
      sessionId: args.sessionId,
      role: "user",
      content: args.userMessage,
    });

    // Fetch existing messages history and user profile from Convex
    const history = await ctx.runQuery(api.sessions.getSessionHistory, {
      sessionId: args.sessionId,
    });

    const userProfile = await ctx.runQuery(api.sessions.getUserProfileBySession, {
      sessionId: args.sessionId,
    });

    // Fetch training list and company info from database, merging latest local seeds so newly added trainings always appear
    const trainingsInDb = await ctx.runQuery(api.trainings.getTrainingList, {});
    const seedSlugs = new Set(SEED_TRAININGS_DATA.map((t) => t.slug));
    const extraDbTrainings = (trainingsInDb || []).filter((t: any) => !seedSlugs.has(t.slug));
    const trainings = [...SEED_TRAININGS_DATA, ...extraDbTrainings];

    // Extract basic profile intent from user message
    const updatedProfileData = extractProfileFromMessage(args.userMessage, userProfile);
    if (updatedProfileData) {
      await ctx.runMutation(api.sessions.updateUserProfile, {
        sessionId: args.sessionId,
        ...updatedProfileData,
      });
    }

    const currentProfile = {
      ...(userProfile || {}),
      ...(updatedProfileData || {}),
    };

    // Check if user has provided ANY profile info (occupation, education, interest, skills, or goals)
    const hasProfileInfo =
      Boolean(currentProfile.occupation) ||
      Boolean(currentProfile.education) ||
      Boolean(currentProfile.industry) ||
      Boolean(currentProfile.interests?.length) ||
      Boolean(currentProfile.skills?.length) ||
      Boolean(currentProfile.goals?.length);

    let calculatedRecommendations: any[] = [];

    // ONLY calculate recommendation cards IF user profile actually contains profile info
    if (hasProfileInfo) {
      const scored = trainings.map((t: any) => {
        const { score, matchedReasons } = scoreTraining(t, currentProfile);
        return {
          trainingId: t.slug,
          topic: t.name,
          category: t.category,
          level: t.level,
          duration: t.duration,
          mode: t.mode,
          certification: t.certification,
          url: t.url || "https://bit.ly/4cz9xct",
          score,
          matchedReasons,
        };
      });

      scored.sort((a: any, b: any) => b.score - a.score);
      calculatedRecommendations = scored.slice(0, 3);
    }

    // Build context data for system prompt
    const todayWib = new Date().toLocaleDateString("id-ID", {
      timeZone: "Asia/Jakarta",
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    });

    const dataContext = `
[CURRENT DATE (WIB)]: ${todayWib}
[ACTUAL COMPANY & UPCOMING TRAINING DATA]
Company Name: ${COMPANY_PROFILE_DATA.name} (${COMPANY_PROFILE_DATA.tagline})
Location: ${COMPANY_PROFILE_DATA.location}
Contacts: CS WA: ${COMPANY_PROFILE_DATA.contacts.phoneCS}, Training WA 1: ${COMPANY_PROFILE_DATA.contacts.phoneTraining}, Training WA 2: ${COMPANY_PROFILE_DATA.contacts.phoneTraining2}, Email: ${COMPANY_PROFILE_DATA.contacts.emailGeneral}, Admin Email: ${COMPANY_PROFILE_DATA.contacts.emailAdmin}
Bank BCA: ${COMPANY_PROFILE_DATA.bankAccount.accountNumber} a/n ${COMPANY_PROFILE_DATA.bankAccount.accountHolder}

PELATIHAN TERDEKAT / YANG AKAN DATANG (UPCOMING - OPEN REGISTRATION):
1. [🔥 TERBARU & TERDEKAT - ONLINE] BOOTCAMP SUSTAINABILITY REPORTING
   • Penyelenggara: PT Mosha Sinalsal Solusi, Zonaebt & Masebi
   • Format: Online Zoom Meeting (9 Pertemuan / 9+ Sesi Live & Intensif)
   • Jadwal: 18 Desember 2026 s.d. 23 Januari 2027
   • Biaya: Rp 3.100.000 (Harga Spesial dari Rp 5.000.000, batas bayar 17 Desember 2026)
   • Materi: 9 Modul (Fondasi Standar, Materialitas, Tata Kelola, Kinerja Lingkungan/Sosial/Ekonomi, Data & Assurance, Anti-Greenwashing Storytelling, Clinic Review Draft, Final Project)
   • Benefit: E-Sertifikat kelulusan, Gratis mini class Zonaebt, E-Sertifikat karbon, Mentor berpengalaman, Recording & Materi, Study case, Group diskusi bareng mentor
   • Tautan Pendaftaran: https://moshassolusi.com/pendaftaran-sustainability-reporting (/pendaftaran-sustainability-reporting)

2. [ONLINE] Pengenalan, Desain & Commissioning PLTS (Sistem Pembangkit Listrik Tenaga Surya)
   • Penyelenggara: PT Mosha Sinalsal Solusi & Masebi
   • Format: Online via Google Meet / Zoom
   • Jadwal Batch: Minggu, 06 Desember 2026 | 18.30 – 21.30 WIB (Tersedia info batch berikutnya & rekaman via admin)
   • Biaya: Rp 300.000
   • Tautan Pendaftaran: https://moshassolusi.com/pendaftaran-plts-commissioning (/pendaftaran-plts-commissioning)

3. [OFFLINE BATAM] Training Offline Basic Statistics For Industries (SPC & Minitab)
   • Penyelenggara: PT Mosha Sinalsal Solusi & Masebi
   • Format: Offline Tatap Muka (Ruko Bukit Kemuning Blok DD3 No. 02, Batam)
   • Jadwal Batch: 28 – 29 November 2026 | 18.30 – 21.00 WIB (Tersedia batch berikutnya & In-House Training)
   • Biaya: Rp 600.000
   • Tautan Pendaftaran: https://moshassolusi.com/pendaftaran-basic-statistics-for-industries (/pendaftaran-basic-statistics-for-industries)

4. [ONLINE & OFFLINE BATAM] Commissioning Fasilitas Oil & Gas dan Pembangkit Listrik
   • Online Intensif (7 Topik): Rp 600.000 — /pendaftaran-commissioning-oil-gas-pembangkit-online
   • Online Reguler (2 x 2,5 Jam): Rp 500.000 — /pendaftaran?training=oil-gas-power-plant-online
   • Offline Batam (2 Hari / 10 Modul, Ruko Bukit Kemuning DD3 No. 02 Batam): Rp 1.500.000 — /pendaftaran?training=oil-gas-power-plant-offline

5. [ONLINE] Program Unggulan Lainnya (Batch Reguler / In-House):
   • Bootcamp Corporate ESG Strategy & Sustainability Management (Rp 3.100.000) — /pendaftaran-corporate-esg-strategy
   • Training HOMER Pro – Desain, Simulasi & Analisis PLTS Hybrid (Rp 300.000) — /pendaftaran-homer-pro
   • Commissioning Mechanical & Piping (Online, Rp 450.000) & Commissioning Electrical & Instrumentation (Online, Rp 450.000)

[AVAILABLE TRAINING CATALOG (${trainings.length} TOPICS)]
${trainings
  .map(
    (t: any) =>
      `• [No.${t.no}] ${t.name} | Kat: ${t.category} | Durasi: ${t.duration} | Mode: ${t.mode} | Sertifikasi: ${t.certification}`
  )
  .join("\n")}

[CURRENT USER KNOWN PROFILE]
${JSON.stringify(currentProfile, null, 2)}
[HAS USER PROVIDED BACKGROUND DETAILS]: ${hasProfileInfo ? "YES" : "NO - MUST ASK BACKGROUND FIRST"}
`;

    // Construct OpenRouter API messages
    const openRouterMessages: OpenRouterMessage[] = [
      { role: "system", content: `${SYSTEM_PROMPT}\n\n${dataContext}` },
    ];

    // Include last 8 history messages for conversation continuity
    const historySlice = history.slice(-8);
    for (const msg of historySlice) {
      if (msg.role === "user" || msg.role === "assistant") {
        let content = msg.content;
        if (msg.role === "assistant") {
          content = content.replace(/<think>[\s\S]*?<\/think>/gi, "").trim();
          if (/^(?:okay|the user|first,|let me unpack|looking at the)/i.test(content)) {
            const marker = content.search(/(?:\n\n|\r\n\r\n)(?:Halo|Hai|Selamat|Tentu|Menarik|Wah|Keren|Untuk|Mengenai|Program|Pelatihan|Terkait|Commissioning)/i);
            if (marker !== -1) content = content.substring(marker).trim();
          }
        }
        openRouterMessages.push({
          role: msg.role as "user" | "assistant",
          content,
        });
      }
    }

    // Context-aware fast fallback response generator
    const fallbackResponse = () => {
      const q = args.userMessage.toLowerCase();

      // 0. Greeting / Salam — respond warmly without forcing recommendations
      if (
        /^(halo|hai|hi|hello|selamat\s+(pagi|siang|sore|malam)|assalamualaikum|permisi|hei|hey)[!.,\s]*$/i.test(q)
      ) {
        return (
          `Halo! Selamat datang di **PT Mosha Sinalsal Solusi** 🤖\n\n` +
          `Saya **Mosha AI Assistant**, siap membantu mencarikan pelatihan & sertifikasi yang paling cocok untuk Anda.\n\n` +
          `Program pelatihan unggulan terdekat yang sedang dibuka:\n` +
          `1. 🌱 **Bootcamp Sustainability Reporting** (Online Zoom, 18 Des 2026 – 23 Jan 2027, 9 Pertemuan)\n` +
          `2. ☀️ **Pengenalan, Desain & Commissioning PLTS** (Online Zoom/Meet, Batch Desember & Reguler)\n` +
          `3. 📊 **Basic Statistics For Industries (SPC & Minitab)** (Offline Batam)\n` +
          `4. ⚙️ **Commissioning Fasilitas Oil & Gas & Pembangkit Listrik** (Online & Offline Batam)\n\n` +
          `Silakan tanyakan detail jadwal, biaya, atau ceritakan latar belakang Anda untuk rekomendasi!`
        );
      }

      // Comparison / Difference between active trainings
      if (
        (q.includes("beda") || q.includes("perbedaan") || q.includes("banding") || q.includes("compare")) &&
        (q.includes("plts") || q.includes("oil") || q.includes("gas") || q.includes("esg") || q.includes("sustainability") || q.includes("homer") || q.includes("training") || q.includes("pelatihan"))
      ) {
        return (
          `Berikut perbandingan program pelatihan unggulan di **PT Mosha Sinalsal Solusi**:\n\n` +
          `🌱 **1. Bootcamp Sustainability Reporting (Terdekat: 18 Des 2026 – 23 Jan 2027)**\n` +
          `• **Fokus**: Praktik penyusunan Sustainability Report standar industri (9 Modul: Materialitas, Tata Kelola, Emisi/Iklim, Data & Assurance, Anti-Greenwashing, Final Project).\n` +
          `• **Mode & Biaya**: **Online Zoom Meeting** (9 Pertemuan) | **Rp 3.100.000** (Promo dari Rp 5 Juta).\n` +
          `• **Daftar**: [Form Sustainability Reporting](/pendaftaran-sustainability-reporting)\n\n` +
          `🌿 **2. Bootcamp Corporate ESG Strategy & Sustainability Management**\n` +
          `• **Fokus**: Strategi ESG Korporat, Carbon Accounting, GHG Protocol, Dekarbonisasi & Sustainable Finance.\n` +
          `• **Mode & Biaya**: **Online Zoom Meeting** (8+ Sesi Live) | **Rp 3.100.000**.\n\n` +
          `☀️ **3. Pengenalan, Desain & Commissioning PLTS vs HOMER Pro**\n` +
          `• **PLTS Commissioning**: Pengenalan, komponen PV/Inverter/Baterai, desain & pengujian PLTS (Online, **Rp 300.000**).\n` +
          `• **HOMER Pro**: Simulasi & optimasi teknis-ekonomis PLTS Hybrid dengan software HOMER Pro (Online, **Rp 300.000**).\n\n` +
          `📊 **4. Basic Statistics For Industries & Commissioning Oil & Gas**\n` +
          `• **Basic Statistics**: SPC, Minitab & pengendalian proses industri (Offline Batam, **Rp 600.000**).\n` +
          `• **Commissioning Oil & Gas**: Precommissioning, P&ID Markup, ITR, Hydrocarbon Startup (Online **Rp 500rb–600rb** | Offline Batam **Rp 1,5 Juta**).`
        );
      }

      // 1. Asking for latest schedule / upcoming training
      if (
        q.includes("terbaru") ||
        q.includes("jadwal") ||
        q.includes("kapan") ||
        q.includes("agenda") ||
        q.includes("terdekat") ||
        q.includes("akan datang") ||
        q.includes("upcoming")
      ) {
        return (
          `Berikut daftar **Training yang Akan Datang & Program Unggulan PT Mosha Sinalsal Solusi**:\n\n` +
          `🔥 **1. [TERDEKAT - ONLINE] BOOTCAMP SUSTAINABILITY REPORTING**\n` +
          `• **Jadwal:** 18 Desember 2026 s.d. 23 Januari 2027 (9 Pertemuan / 9+ Sesi Live & Intensif)\n` +
          `• **Mode:** Online Zoom Meeting (PT Mosha, Zonaebt & Masebi)\n` +
          `• **Biaya:** **Rp 3.100.000** *(Harga Spesial dari Rp 5.000.000 — Batas bayar 17 Des 2026)*\n` +
          `• **Materi:** 9 Modul (Fondasi Standar, Materialitas, Tata Kelola, Kinerja Lingkungan/Sosial/Ekonomi, Data & Assurance, Anti-Greenwashing, Clinic Review & Final Project)\n` +
          `• **Pendaftaran:** [Daftar Sekarang](/pendaftaran-sustainability-reporting) | WA: 082268195332\n\n` +
          `☀️ **2. [ONLINE] Pengenalan, Desain & Commissioning PLTS**\n` +
          `• **Jadwal:** Batch Desember (06 Des 2026) & Pendaftaran Batch Berikutnya | 18.30 – 21.30 WIB\n` +
          `• **Mode:** Online via Google Meet / Zoom\n` +
          `• **Biaya:** **Rp 300.000**\n` +
          `• **Pendaftaran:** [Daftar PLTS](/pendaftaran-plts-commissioning)\n\n` +
          `📊 **3. [OFFLINE BATAM] Basic Statistics For Industries (SPC & Minitab)**\n` +
          `• **Lokasi:** Ruko Bukit Kemuning Blok DD3 No. 02, Batam\n` +
          `• **Biaya:** **Rp 600.000** *(Tersedia Batch Reguler & In-House)*\n` +
          `• **Pendaftaran:** [Daftar Basic Statistics](/pendaftaran-basic-statistics-for-industries)\n\n` +
          `⚙️ **4. [ONLINE & OFFLINE] Commissioning Oil & Gas & Pembangkit Listrik**\n` +
          `• **Online Intensif:** Rp 600.000 | **Online Reguler:** Rp 500.000 | **Offline Batam (2 Hari / 10 Modul):** Rp 1.500.000\n` +
          `• **Pendaftaran:** [Daftar Commissioning](/pendaftaran-commissioning-oil-gas-pembangkit-online)\n\n` +
          `Program mana yang paling ingin Anda ikuti?`
        );
      }

      // Sustainability Reporting / ESG Bootcamp specific query
      if (q.includes("sustainability") || q.includes("reporting") || q.includes("esg") || q.includes("zonaebt") || q.includes("karbon")) {
        return (
          `🌱 **Program Unggulan Terdekat: BOOTCAMP SUSTAINABILITY REPORTING**\n\n` +
          `Diselenggarakan oleh **PT Mosha Sinalsal Solusi, Zonaebt & Masebi** secara Online via Zoom Meeting.\n\n` +
          `• 🗓️ **Jadwal:** 18 Desember 2026 s.d. 23 Januari 2027 (9 Pertemuan / 9+ Sesi Live & Intensif)\n` +
          `• 💰 **Biaya Investasi:** **Rp 3.100.000** *(Harga Spesial dari Rp 5.000.000, batas bayar 17 Des 2026)*\n` +
          `• 📚 **9 Modul Utama:**\n` +
          `  01. Fondasi Sustainability Reporting & Lanskap Standar\n` +
          `  02. Materialitas & Keterlibatan Pemangku Kepentingan\n` +
          `  03. Tata Kelola, Strategi & Kerangka Laporan\n` +
          `  04. Kinerja Lingkungan: Energi, Emisi & Iklim\n` +
          `  05. Kinerja Sosial & Ekonomi\n` +
          `  06. Pengelolaan Data, Pengendalian Internal & Assurance\n` +
          `  07. Penulisan Laporan, Storytelling & Anti-Greenwashing\n` +
          `  08. Clinic Review Draft, Finalisasi & Komunikasi Laporan\n` +
          `  09. Presentasi Final Project & Penutupan\n` +
          `• 🎁 **Benefit:** E-Sertifikat kelulusan, Gratis mini class Zonaebt, E-Sertifikat karbon, Mentor berpengalaman, Recording & Materi, Study case, Group diskusi.\n\n` +
          `📝 **Form Pendaftaran:** [Daftar Bootcamp Sustainability Reporting](/pendaftaran-sustainability-reporting)\n` +
          `📞 **WhatsApp Admin:** 082268195332 / 081261014705`
        );
      }

      // Basic Statistics specific query
      if (q.includes("statistik") || q.includes("statistic") || q.includes("spc") || q.includes("minitab")) {
        return (
          `📊 **Training Offline: Basic Statistics For Industries (SPC & Minitab)**\n\n` +
          `Pelatihan praktis memahami metode statistik untuk pengendalian dan peningkatan proses industri.\n\n` +
          `• 📍 **Lokasi:** Komplek Pertokoan Bukit Kemuning Blok DD3 No. 02, Batam\n` +
          `• ⏰ **Durasi:** 2 Hari (18.30 – 21.00 WIB) | Tersedia Batch Reguler & In-House\n` +
          `• 💰 **Biaya:** **Rp 600.000**\n` +
          `• 📚 **Materi:** Intro To Stats, Basic Stats, SPC, Subgrouping, Hypothesis Testing, Cont Y/Cont X, Cont Y/Disk X, Sample Size & Power\n` +
          `• 📝 **Form Pendaftaran:** [Daftar Basic Statistics](/pendaftaran-basic-statistics-for-industries)\n` +
          `📞 **WhatsApp Admin:** 082268195332`
        );
      }

      // PLTS specific query
      if (q.includes("plts") || q.includes("surya") || q.includes("solar") || q.includes("photovoltaic") || q.includes("homer")) {
        return (
          `Untuk bidang **PLTS (Pembangkit Listrik Tenaga Surya)**, tersedia 2 program unggulan:\n\n` +
          `☀️ **1. Pengenalan, Desain & Commissioning PLTS** (PT Mosha & Masebi)\n` +
          `• **Jadwal:** Batch Desember (06 Desember 2026) / Pendaftaran Batch Reguler berikutnya | 18.30 – 21.30 WIB\n` +
          `• **Format & Biaya:** Online via Google Meet / Zoom — **Rp 300.000**\n` +
          `• **Form Pendaftaran:** [Daftar PLTS Commissioning](/pendaftaran-plts-commissioning)\n\n` +
          `🖥️ **2. HOMER PRO – Desain, Simulasi & Analisis PLTS Hybrid**\n` +
          `• **Fokus:** Simulasi komponen PV/Baterai/Genset & analisis kelayakan ekonomis (NPC, COE, ROI)\n` +
          `• **Format & Biaya:** Online via Google Meet — **Rp 300.000**\n` +
          `• **Form Pendaftaran:** [Daftar HOMER Pro](/pendaftaran-homer-pro)\n\n` +
          `📞 **Kontak WhatsApp:** 0822268195332 / 082392907198`
        );
      }

      // 1b. Asking for catalog / list of all trainings
      if (
        q.includes("semua pelatihan") ||
        q.includes("daftar pelatihan") ||
        q.includes("daftar training") ||
        q.includes("katalog") ||
        q.includes("list training") ||
        q.includes("lihat semua")
      ) {
        return (
          `PT Mosha Sinalsal Solusi menyediakan **${trainings.length}+ program training & sertifikasi** dalam berbagai kategori:\n\n` +
          `1. **Commissioning & Engineering**: Oil & Gas, Power Plant, Mechanical Piping, E&I, Tube Fitting\n` +
          `2. **Renewable Energy (PLTS)**: Teori, Praktik, Design (PVsyst/Helioscope), Sertifikasi KEBTKE\n` +
          `3. **Sustainability & ESG**: Audit Energi, GHG Emission, ESG & ESGRC (BNSP)\n` +
          `4. **Manajemen Proyek & Software**: PMP (BNSP), MS Project, AutoCAD, Minitab\n` +
          `5. **K3 & Sertifikasi Kompetensi**: K3 Umum, K3 Listrik, K3 BNSP\n` +
          `6. **Microsoft Apps & AI**: Excel, Power BI, Copilot, AI Productivity\n\n` +
          `Mau saya bantu carikan yang paling cocok untuk profil Anda?`
        );
      }

      // 2. Asking about cost / pricing / registration
      if (
        q.includes("biaya") ||
        q.includes("harga") ||
        q.includes("bayar") ||
        (q.includes("daftar") && !q.includes("daftar pelatihan") && !q.includes("daftar training")) ||
        q.includes("registrasi") ||
        q.includes("bca") ||
        q.includes("rekening")
      ) {
        return (
          `Berikut rincian biaya program unggulan & link pendaftaran resmi **PT Mosha Sinalsal Solusi**:\n\n` +
          `• **Bootcamp Sustainability Reporting** *(18 Des 2026 – 23 Jan 2027)*: **Rp 3.100.000** *(Promo dari Rp 5 Juta)*\n` +
          `• **Bootcamp Corporate ESG Strategy**: **Rp 3.100.000**\n` +
          `• **Pengenalan, Desain & Commissioning PLTS**: **Rp 300.000**\n` +
          `• **HOMER PRO – PLTS Hybrid**: **Rp 300.000**\n` +
          `• **Basic Statistics For Industries (Offline Batam)**: **Rp 600.000**\n` +
          `• **Commissioning Oil & Gas & Pembangkit**: Online **Rp 500rb–600rb** | Offline Batam **Rp 1.500.000**\n\n` +
          `📝 **Link Formulir Pendaftaran:** [Buka Halaman Pendaftaran](/pendaftaran)\n` +
          `💳 **Pembayaran Rekening Resmi:**\n` +
          `• Bank Central Asia (BCA): **${COMPANY_PROFILE_DATA.bankAccount.accountNumber}**\n` +
          `• Atas Nama: **${COMPANY_PROFILE_DATA.bankAccount.accountHolder}**\n\n` +
          `Untuk info diskon grup atau kelas In-House, hubungi WhatsApp Training: **${COMPANY_PROFILE_DATA.contacts.phoneTraining}**.`
        );
      }

      // 3. Asking about contact / office location
      if (
        q.includes("kontak") ||
        q.includes("lokasi") ||
        q.includes("alamat") ||
        q.includes("kantor") ||
        /\bwa\b/.test(q) ||
        q.includes("whatsapp")
      ) {
        return (
          `Berikut kontak resmi dan lokasi kantor **PT Mosha Sinalsal Solusi**:\n\n` +
          `📍 **Alamat:** ${COMPANY_PROFILE_DATA.location}\n` +
          `📱 **WhatsApp Training:** ${COMPANY_PROFILE_DATA.contacts.phoneTraining}\n` +
          `📱 **WhatsApp CS:** ${COMPANY_PROFILE_DATA.contacts.phoneCS}\n` +
          `✉️ **Email:** ${COMPANY_PROFILE_DATA.contacts.emailGeneral}\n` +
          `⏰ **Jam Operasional:** ${COMPANY_PROFILE_DATA.operatingHours.workdays}`
        );
      }

      // 4. Personalized recommendation if profile exists
      if (hasProfileInfo && calculatedRecommendations.length > 0) {
        return (
          `Berdasarkan informasi profil Anda (${currentProfile.occupation || currentProfile.education || currentProfile.interests?.join(", ") || "teknis"}), berikut rekomendasi pelatihan di **PT Mosha Sinalsal Solusi** yang paling sesuai:\n\n` +
          calculatedRecommendations
            .map(
              (rec: any, idx: number) =>
                `**${idx + 1}. ${rec.topic}** (Relevansi: ${rec.score}%)\n` +
                `• Mode: ${rec.mode} | Durasi: ${rec.duration}\n` +
                `• Mengapa cocok: ${rec.matchedReasons.join("; ")}\n`
            )
            .join("\n") +
          `\nApakah Anda ingin berkonsultasi lebih lanjut mengenai jadwal atau silabus modul materi di atas?`
        );
      }

      // 5. Default welcoming question
      return (
        `Tentu! Saya siap membantu mencari pelatihan yang paling sesuai dengan kebutuhan Anda di **PT Mosha Sinalsal Solusi**.\n\n` +
        `Agar rekomendasi yang saya berikan akurat, boleh tahu:\n` +
        `1. Saat ini Anda berstatus sebagai **Mahasiswa, Teknisi, Engineer**, atau bidang pekerjaan lainnya?\n` +
        `2. Bidang apa yang ingin Anda pelajari (misal: *Commissioning Oil & Gas, PLTS Energi Terbarukan, K3 Safety, atau Software & AI*)?`
      );
    };

    let aiTextResult = "";
    let hasError = false;

    // Check if API Key is placeholder or missing
    const isInvalidKey =
      !apiKey ||
      apiKey === "" ||
      apiKey.includes("YOUR_OPENROUTER_API_KEY") ||
      apiKey.includes("KEY_BARU_KAMU") ||
      apiKey.includes("YOUR_KEY");

    if (isInvalidKey) {
      // Immediate fast fallback response (0 ms delay)
      aiTextResult = fallbackResponse();
    } else {
      // Try models sequentially
      for (const targetModel of OPENROUTER_MODELS) {
        try {
          const controller = new AbortController();
          const timeoutId = setTimeout(() => controller.abort(), 7000); // 7s timeout per model

          const response = await fetch(OPENROUTER_ENDPOINT, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${apiKey}`,
              "HTTP-Referer": "https://moshassolusi.com",
              "X-Title": "PT Mosha AI Consultant",
            },
            body: JSON.stringify({
              model: targetModel,
              messages: openRouterMessages,
              temperature: 0.7,
              max_tokens: 800,
              reasoning: { effort: "none" },
            }),
            signal: controller.signal,
          });

          clearTimeout(timeoutId);

          if (response.ok) {
            const data = await response.json();
            const rawContent = data?.choices?.[0]?.message?.content;
            if (rawContent && typeof rawContent === "string") {
              // Strip <think>...</think> reasoning tags if any
              let cleaned = rawContent.replace(/<think>[\s\S]*?<\/think>/gi, "").trim();

              // Strip leaked English reasoning preamble if any
              if (/^(?:okay|the user|first,|let me unpack|looking at the)/i.test(cleaned)) {
                const marker = cleaned.search(/(?:\n\n|\r\n\r\n)(?:Halo|Hai|Selamat|Tentu|Menarik|Wah|Keren|Untuk|Mengenai|Program|Pelatihan|Terkait|Commissioning)/i);
                if (marker !== -1) {
                  cleaned = cleaned.substring(marker).trim();
                }
              }

              if (cleaned) {
                aiTextResult = cleaned;
                hasError = false;
                break; // Success!
              }
            }
          } else {
            const errText = await response.text();
            console.warn(`Model ${targetModel} returned status ${response.status}:`, errText);
          }
        } catch (err: any) {
          console.warn(`Model ${targetModel} fetch error:`, err?.message || err);
        }
      }

      // If all models failed or rate-limited, use intelligent fallback response
      if (!aiTextResult) {
        hasError = true;
        aiTextResult = fallbackResponse();
      }
    }

    // Determine if recommendation cards should be displayed alongside response
    // Strict rule: ONLY display recommendation cards when user explicitly asks for recommendations
    const userQueryLower = args.userMessage.toLowerCase();
    const shouldAttachCards =
      calculatedRecommendations.length > 0 &&
      (userQueryLower.includes("rekomendasi") ||
        userQueryLower.includes("rekomendasikan") ||
        userQueryLower.includes("saran pelatihan") ||
        userQueryLower.includes("pelatihan apa yang cocok") ||
        userQueryLower.includes("cari pelatihan yang cocok"));

    const finalRecommendations = shouldAttachCards ? calculatedRecommendations : undefined;

    // Save assistant message to database
    await ctx.runMutation(api.sessions.saveChatMessage, {
      sessionId: args.sessionId,
      role: "assistant",
      content: aiTextResult,
      recommendations: finalRecommendations,
    });

    return {
      text: aiTextResult,
      recommendations: finalRecommendations || null,
      hasError,
    };
  },
});

function extractProfileFromMessage(
  userMsg: string,
  existingProfile: any
): Partial<any> | null {
  const text = userMsg.toLowerCase();
  const update: any = {};

  if (text.includes("mahasiswa") || text.includes("kuliah") || text.includes("kampus")) {
    update.occupation = "Mahasiswa";
    update.level = "Pemula";
  } else if (text.includes("teknisi") || text.includes("fitter")) {
    update.occupation = "Teknisi";
  } else if (text.includes("engineer") || text.includes("insinyur")) {
    update.occupation = "Engineer";
  } else if (text.includes("fresh graduate") || text.includes("lulusan baru")) {
    update.experience = "Fresh Graduate";
    update.level = "Pemula";
  }

  // Detect education / field of study
  if (/\b(it|ti|informatika|komputer|software)\b/i.test(text)) {
    update.education = "Teknologi Informasi (IT)";
  } else if (text.includes("akuntan") || text.includes("akuntansi") || text.includes("keuangan")) {
    update.education = "Akuntansi & Keuangan";
  } else if (text.includes("mesin") || text.includes("mechanical")) {
    update.education = "Teknik Mesin";
  } else if (text.includes("elektro") || text.includes("listrik")) {
    update.education = "Teknik Elektro";
  }

  const interests: string[] = existingProfile?.interests ? [...existingProfile.interests] : [];
  if (/\bai\b/i.test(text) || text.includes("intelligence") || text.includes("kecerdasan buatan")) {
    if (!interests.includes("AI")) interests.push("AI");
  }
  if (text.includes("oil") || /\bgas\b/.test(text) || text.includes("migas")) {
    if (!interests.includes("Oil & Gas")) interests.push("Oil & Gas");
  }
  if (text.includes("plts") || text.includes("solar") || text.includes("surya") || text.includes("energi terbarukan")) {
    if (!interests.includes("PLTS")) interests.push("PLTS");
  }
  if (text.includes("k3") || text.includes("safety") || text.includes("hse")) {
    if (!interests.includes("K3 Safety")) interests.push("K3 Safety");
  }
  if (text.includes("piping") || text.includes("mechanical")) {
    if (!interests.includes("Mechanical & Piping")) interests.push("Mechanical & Piping");
  }
  if (text.includes("commissioning")) {
    if (!interests.includes("Commissioning")) interests.push("Commissioning");
  }
  if (text.includes("esg") || text.includes("sustainability") || text.includes("reporting") || text.includes("karbon") || text.includes("gri")) {
    if (!interests.includes("ESG")) interests.push("ESG");
    if (!interests.includes("Sustainability")) interests.push("Sustainability");
  }
  if (text.includes("statistik") || text.includes("statistic") || text.includes("spc") || text.includes("minitab")) {
    if (!interests.includes("Statistics")) interests.push("Statistics");
  }
  if (interests.length > 0) {
    update.interests = interests;
  }

  if (text.includes("sertifikat") || text.includes("sertifikasi") || text.includes("bnsp") || text.includes("kebtke")) {
    update.goals = Array.from(new Set([...(existingProfile?.goals || []), "Sertifikasi"]));
  }
  if (text.includes("karier") || /\bkerja\b/.test(text) || text.includes("pekerjaan") || text.includes("karir")) {
    update.goals = Array.from(new Set([...(existingProfile?.goals || []), "Pengembangan Karier"]));
  }

  return Object.keys(update).length > 0 ? update : null;
}
