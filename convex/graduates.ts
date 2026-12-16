import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

interface GraduateSeed {
  fullName: string;
  completionDate: string;
  trainingTopic: string;
  trainingCategory?: string;
  certificateNumber: string;
  institution?: string;
  grade?: string;
  hours?: string;
  status: string;
  notes?: string;
  certificateImageUrl?: string;
  venue?: string;
  instructor?: string;
}

export const INITIAL_GRADUATES: GraduateSeed[] = [
  // Pengenalan, Desain & Commissioning PLTS (17 Oktober 2026)
  {
    fullName: "SAMUEL FEBRIANTO SIMBOLON",
    completionDate: "17 Oktober 2026",
    trainingTopic: "Pengenalan, Desain & Commissioning PLTS",
    trainingCategory: "Renewable Energy (PLTS)",
    certificateNumber: "MSS-PVOL06-102601",
    institution: "Peserta Profesional",
    hours: "32 Jam Pelatihan",
    venue: "ONLINE VIA ZOOM",
    instructor: "Emos Arapenta Ginting",
    certificateImageUrl: "/images/certificates/sertifikat-samuel-febrianto-simbolon.jpg",
    status: "verified",
    notes: "Menyelesaikan program pelatihan teknis Pengenalan, Desain & Commissioning PLTS (Sistem Pembangkit Listrik Tenaga Surya).",
  },
  {
    fullName: "RIZKY NAHDATUL",
    completionDate: "17 Oktober 2026",
    trainingTopic: "Pengenalan, Desain & Commissioning PLTS",
    trainingCategory: "Renewable Energy (PLTS)",
    certificateNumber: "MSS-PVOL06-102602",
    institution: "Peserta Profesional",
    hours: "32 Jam Pelatihan",
    venue: "ONLINE VIA ZOOM",
    instructor: "Emos Arapenta Ginting",
    certificateImageUrl: "/images/certificates/sertifikat-rizky-nahdatul.jpg",
    status: "verified",
    notes: "Menyelesaikan program pelatihan teknis Pengenalan, Desain & Commissioning PLTS (Sistem Pembangkit Listrik Tenaga Surya).",
  },
  {
    fullName: "SEKAR AYU ARUMNINGTYAS",
    completionDate: "17 Oktober 2026",
    trainingTopic: "Pengenalan, Desain & Commissioning PLTS",
    trainingCategory: "Renewable Energy (PLTS)",
    certificateNumber: "MSS-PVOL06-102603",
    institution: "Peserta Profesional",
    hours: "32 Jam Pelatihan",
    venue: "ONLINE VIA ZOOM",
    instructor: "Emos Arapenta Ginting",
    certificateImageUrl: "/images/certificates/sertifikat-sekar-ayu-arumningtyas.jpg",
    status: "verified",
    notes: "Menyelesaikan program pelatihan teknis Pengenalan, Desain & Commissioning PLTS (Sistem Pembangkit Listrik Tenaga Surya).",
  },
  {
    fullName: "GINANJAR RAGANATA",
    completionDate: "17 Oktober 2026",
    trainingTopic: "Pengenalan, Desain & Commissioning PLTS",
    trainingCategory: "Renewable Energy (PLTS)",
    certificateNumber: "MSS-PVOL06-102604",
    institution: "Peserta Profesional",
    hours: "32 Jam Pelatihan",
    venue: "ONLINE VIA ZOOM",
    instructor: "Emos Arapenta Ginting",
    certificateImageUrl: "/images/certificates/sertifikat-ginanjar-raganata.jpg",
    status: "verified",
    notes: "Menyelesaikan program pelatihan teknis Pengenalan, Desain & Commissioning PLTS (Sistem Pembangkit Listrik Tenaga Surya).",
  },
  {
    fullName: "ZAKI IMAMI",
    completionDate: "17 Oktober 2026",
    trainingTopic: "Pengenalan, Desain & Commissioning PLTS",
    trainingCategory: "Renewable Energy (PLTS)",
    certificateNumber: "MSS-PVOL06-102605",
    institution: "Peserta Profesional",
    hours: "32 Jam Pelatihan",
    venue: "ONLINE VIA ZOOM",
    instructor: "Emos Arapenta Ginting",
    certificateImageUrl: "/images/certificates/sertifikat-zaki-imami.jpg",
    status: "verified",
    notes: "Menyelesaikan program pelatihan teknis Pengenalan, Desain & Commissioning PLTS (Sistem Pembangkit Listrik Tenaga Surya).",
  },
  {
    fullName: "YUDHA SEPTIAWAN",
    completionDate: "17 Oktober 2026",
    trainingTopic: "Pengenalan, Desain & Commissioning PLTS",
    trainingCategory: "Renewable Energy (PLTS)",
    certificateNumber: "MSS-PVOL06-102606",
    institution: "Peserta Profesional",
    hours: "32 Jam Pelatihan",
    venue: "ONLINE VIA ZOOM",
    instructor: "Emos Arapenta Ginting",
    certificateImageUrl: "/images/certificates/sertifikat-yudha-septiawan.jpg",
    status: "verified",
    notes: "Menyelesaikan program pelatihan teknis Pengenalan, Desain & Commissioning PLTS (Sistem Pembangkit Listrik Tenaga Surya).",
  },
  {
    fullName: "MUHAMMAD REZA FATHONI",
    completionDate: "17 Oktober 2026",
    trainingTopic: "Pengenalan, Desain & Commissioning PLTS",
    trainingCategory: "Renewable Energy (PLTS)",
    certificateNumber: "MSS-PVOL06-102607",
    institution: "Peserta Profesional",
    hours: "32 Jam Pelatihan",
    venue: "ONLINE VIA ZOOM",
    instructor: "Emos Arapenta Ginting",
    certificateImageUrl: "/images/certificates/sertifikat-muhammad-reza-fathoni.jpg",
    status: "verified",
    notes: "Menyelesaikan program pelatihan teknis Pengenalan, Desain & Commissioning PLTS (Sistem Pembangkit Listrik Tenaga Surya).",
  },
  {
    fullName: "JETHRO BRYAN SITORUS",
    completionDate: "17 Oktober 2026",
    trainingTopic: "Pengenalan, Desain & Commissioning PLTS",
    trainingCategory: "Renewable Energy (PLTS)",
    certificateNumber: "MSS-PVOL06-102608",
    institution: "Peserta Profesional",
    hours: "32 Jam Pelatihan",
    venue: "ONLINE VIA ZOOM",
    instructor: "Emos Arapenta Ginting",
    certificateImageUrl: "/images/certificates/sertifikat-jethro-bryan-sitorus.jpg",
    status: "verified",
    notes: "Menyelesaikan program pelatihan teknis Pengenalan, Desain & Commissioning PLTS (Sistem Pembangkit Listrik Tenaga Surya).",
  },

  // Commissioning in Oil & Gas and Power Plant Project (26 – 27 September 2026)
  {
    fullName: "KAISAR ALI KAMARLIS",
    completionDate: "26 – 27 September 2026",
    trainingTopic: "Commissioning in Oil & Gas and Power Plant Project",
    trainingCategory: "Commissioning & Engineering",
    certificateNumber: "MSS-COF22-092601",
    institution: "Peserta Profesional",
    hours: "40 Jam Pelatihan",
    status: "verified",
    venue: "BATAM",
    instructor: "Emos Arapenta Ginting",
    certificateImageUrl: "/images/certificates/sertifikat-kaisar-ali-kamarlis.png",
    notes: "Menyelesaikan program pelatihan teknis Commissioning in Oil & Gas and Power Plant Project di Batam.",
  },
  {
    fullName: "WAHYU HIDAYAT",
    completionDate: "26 – 27 September 2026",
    trainingTopic: "Commissioning in Oil & Gas and Power Plant Project",
    trainingCategory: "Commissioning & Engineering",
    certificateNumber: "MSS-COF22-092602",
    institution: "Peserta Profesional",
    hours: "40 Jam Pelatihan",
    status: "verified",
    venue: "BATAM",
    instructor: "Emos Arapenta Ginting",
    certificateImageUrl: "/images/certificates/sertifikat-wahyu-hidayat.png",
    notes: "Menyelesaikan program pelatihan teknis Commissioning in Oil & Gas and Power Plant Project di Batam.",
  },
  // Commissioning in Oil & Gas and Power Plant Project (Online - 13 November 2026)
  {
    fullName: "TONY FEBRIYANTO",
    completionDate: "13 November 2026",
    trainingTopic: "Commissioning in Oil & Gas and Power Plant Project",
    trainingCategory: "Commissioning & Engineering",
    certificateNumber: "MSS-COL23-112601",
    institution: "Peserta Profesional",
    hours: "32 Jam Pelatihan",
    status: "verified",
    venue: "ONLINE VIA ZOOM",
    instructor: "Emos Arapenta Ginting",
    certificateImageUrl: "/images/certificates/sertifikat-tony-febriyanto.jpg",
    notes: "Menyelesaikan program pelatihan teknis Commissioning in Oil & Gas and Power Plant Project secara Online via Zoom.",
  },
  {
    fullName: "ARNALDO",
    completionDate: "13 November 2026",
    trainingTopic: "Commissioning in Oil & Gas and Power Plant Project",
    trainingCategory: "Commissioning & Engineering",
    certificateNumber: "MSS-COL23-112602",
    institution: "Peserta Profesional",
    hours: "32 Jam Pelatihan",
    status: "verified",
    venue: "ONLINE VIA ZOOM",
    instructor: "Emos Arapenta Ginting",
    certificateImageUrl: "/images/certificates/sertifikat-arnaldo.jpg",
    notes: "Menyelesaikan program pelatihan teknis Commissioning in Oil & Gas and Power Plant Project secara Online via Zoom.",
  },
  // Pengenalan, Desain & Commissioning PLTS (13 Desember 2026)
  {
    fullName: "ROBBY KURNIAWAN, S.T.",
    completionDate: "13 Desember 2026",
    trainingTopic: "Pengenalan, Desain & Commissioning PLTS",
    trainingCategory: "Renewable Energy (PLTS)",
    certificateNumber: "MSS-PVOL07-122601",
    institution: "Peserta Profesional",
    hours: "32 Jam Pelatihan",
    venue: "ONLINE VIA ZOOM",
    instructor: "Emos Arapenta Ginting",
    certificateImageUrl: "/images/certificates/sertifikat-robby-kurniawan.jpg",
    status: "verified",
    notes: "Menyelesaikan program pelatihan teknis Pengenalan, Desain & Commissioning PLTS (Sistem Pembangkit Listrik Tenaga Surya).",
  },
  {
    fullName: "ABENG YOGTA",
    completionDate: "13 Desember 2026",
    trainingTopic: "Pengenalan, Desain & Commissioning PLTS",
    trainingCategory: "Renewable Energy (PLTS)",
    certificateNumber: "MSS-PVOL07-122602",
    institution: "Peserta Profesional",
    hours: "32 Jam Pelatihan",
    venue: "ONLINE VIA ZOOM",
    instructor: "Emos Arapenta Ginting",
    certificateImageUrl: "/images/certificates/sertifikat-abeng-yogta.jpg",
    status: "verified",
    notes: "Menyelesaikan program pelatihan teknis Pengenalan, Desain & Commissioning PLTS (Sistem Pembangkit Listrik Tenaga Surya).",
  },
  {
    fullName: "HERLAMBANG ADITYA PRATAMA",
    completionDate: "13 Desember 2026",
    trainingTopic: "Pengenalan, Desain & Commissioning PLTS",
    trainingCategory: "Renewable Energy (PLTS)",
    certificateNumber: "MSS-PVOL07-122603",
    institution: "Peserta Profesional",
    hours: "32 Jam Pelatihan",
    venue: "ONLINE VIA ZOOM",
    instructor: "Emos Arapenta Ginting",
    certificateImageUrl: "/images/certificates/sertifikat-herlambang-aditya-pratama.jpg",
    status: "verified",
    notes: "Menyelesaikan program pelatihan teknis Pengenalan, Desain & Commissioning PLTS (Sistem Pembangkit Listrik Tenaga Surya).",
  },
  {
    fullName: "PANGONDIAN M NAINGGOLAN",
    completionDate: "13 Desember 2026",
    trainingTopic: "Pengenalan, Desain & Commissioning PLTS",
    trainingCategory: "Renewable Energy (PLTS)",
    certificateNumber: "MSS-PVOL07-122604",
    institution: "Peserta Profesional",
    hours: "32 Jam Pelatihan",
    venue: "ONLINE VIA ZOOM",
    instructor: "Emos Arapenta Ginting",
    certificateImageUrl: "/images/certificates/sertifikat-pangondian-m-nainggolan.jpg",
    status: "verified",
    notes: "Menyelesaikan program pelatihan teknis Pengenalan, Desain & Commissioning PLTS (Sistem Pembangkit Listrik Tenaga Surya).",
  },
];

export const listGraduates = query({
  args: {
    searchQuery: v.optional(v.string()),
    category: v.optional(v.string()),
    limit: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    let graduates = await ctx.db
      .query("trainingGraduates")
      .withIndex("by_createdAt")
      .order("desc")
      .take(args.limit ?? 100);

    // If query returned results, filter by search & category if specified
    if (args.searchQuery) {
      const q = args.searchQuery.toLowerCase().trim();
      graduates = graduates.filter(
        (g) =>
          g.fullName.toLowerCase().includes(q) ||
          g.certificateNumber.toLowerCase().includes(q) ||
          g.trainingTopic.toLowerCase().includes(q) ||
          (g.institution && g.institution.toLowerCase().includes(q))
      );
    }

    if (args.category && args.category !== "all") {
      graduates = graduates.filter((g) => g.trainingCategory === args.category);
    }

    return graduates;
  },
});

export const getGraduateByCertificate = query({
  args: {
    certificateNumber: v.string(),
  },
  handler: async (ctx, args) => {
    const graduate = await ctx.db
      .query("trainingGraduates")
      .withIndex("by_certificateNumber", (q) =>
        q.eq("certificateNumber", args.certificateNumber.trim())
      )
      .first();

    return graduate;
  },
});

export const seedGraduates = mutation({
  args: {},
  handler: async (ctx) => {
    const existing = await ctx.db.query("trainingGraduates").take(1);
    if (existing.length > 0) {
      return { status: "already_seeded", count: existing.length };
    }

    const insertedIds = [];
    const now = Date.now();
    for (let i = 0; i < INITIAL_GRADUATES.length; i++) {
      const grad = INITIAL_GRADUATES[i];
      const id = await ctx.db.insert("trainingGraduates", {
        fullName: grad.fullName,
        completionDate: grad.completionDate,
        trainingTopic: grad.trainingTopic,
        trainingCategory: grad.trainingCategory,
        certificateNumber: grad.certificateNumber,
        institution: grad.institution,
        grade: grad.grade,
        hours: grad.hours,
        status: grad.status,
        notes: grad.notes,
        certificateImageUrl: grad.certificateImageUrl,
        venue: grad.venue,
        instructor: grad.instructor,
        createdAt: now - i * 86400000,
      });
      insertedIds.push(id);
    }

    return { status: "success", count: insertedIds.length };
  },
});

export const reseedWithOfficialGraduates = mutation({
  args: {},
  handler: async (ctx) => {
    const existing = await ctx.db.query("trainingGraduates").collect();
    for (const record of existing) {
      await ctx.db.delete(record._id);
    }

    const insertedIds = [];
    const now = Date.now();
    for (let i = 0; i < INITIAL_GRADUATES.length; i++) {
      const grad = INITIAL_GRADUATES[i];
      const id = await ctx.db.insert("trainingGraduates", {
        fullName: grad.fullName,
        completionDate: grad.completionDate,
        trainingTopic: grad.trainingTopic,
        trainingCategory: grad.trainingCategory,
        certificateNumber: grad.certificateNumber,
        institution: grad.institution,
        grade: grad.grade,
        hours: grad.hours,
        status: grad.status,
        notes: grad.notes,
        certificateImageUrl: grad.certificateImageUrl,
        venue: grad.venue,
        instructor: grad.instructor,
        createdAt: now - i * 86400000,
      });
      insertedIds.push(id);
    }

    return { status: "reseeded_success", count: insertedIds.length };
  },
});

export const updateOfficialCertificates = mutation({
  args: {},
  handler: async (ctx) => {
    const graduates = await ctx.db.query("trainingGraduates").collect();
    let updatedCount = 0;

    for (const g of graduates) {
      const nameUpper = g.fullName.toUpperCase();
      if (nameUpper.includes("KAISAR ALI")) {
        await ctx.db.patch(g._id, {
          certificateNumber: "MSS-COF22-092601",
          trainingTopic: "Commissioning in Oil & Gas and Power Plant Project",
          completionDate: "26 – 27 September 2026",
          certificateImageUrl: "/images/certificates/sertifikat-kaisar-ali-kamarlis.png",
          venue: "BATAM",
          instructor: "Emos Arapenta Ginting",
          notes: "Menyelesaikan program pelatihan teknis Commissioning in Oil & Gas and Power Plant Project di Batam.",
        });
        updatedCount++;
      } else if (nameUpper.includes("WAHYU HIDAYAT")) {
        await ctx.db.patch(g._id, {
          certificateNumber: "MSS-COF22-092602",
          trainingTopic: "Commissioning in Oil & Gas and Power Plant Project",
          completionDate: "26 – 27 September 2026",
          certificateImageUrl: "/images/certificates/sertifikat-wahyu-hidayat.png",
          venue: "BATAM",
          instructor: "Emos Arapenta Ginting",
          notes: "Menyelesaikan program pelatihan teknis Commissioning in Oil & Gas and Power Plant Project di Batam.",
        });
        updatedCount++;
      } else if (nameUpper.includes("SAMUEL FEBRIANTO")) {
        await ctx.db.patch(g._id, {
          certificateNumber: "MSS-PVOL06-102601",
          certificateImageUrl: "/images/certificates/sertifikat-samuel-febrianto-simbolon.jpg",
          venue: "ONLINE VIA ZOOM",
          instructor: "Emos Arapenta Ginting",
        });
        updatedCount++;
      } else if (nameUpper.includes("RIZKY NAHDATUL")) {
        await ctx.db.patch(g._id, {
          certificateNumber: "MSS-PVOL06-102602",
          certificateImageUrl: "/images/certificates/sertifikat-rizky-nahdatul.jpg",
          venue: "ONLINE VIA ZOOM",
          instructor: "Emos Arapenta Ginting",
        });
        updatedCount++;
      } else if (nameUpper.includes("SEKAR AYU")) {
        await ctx.db.patch(g._id, {
          certificateNumber: "MSS-PVOL06-102603",
          certificateImageUrl: "/images/certificates/sertifikat-sekar-ayu-arumningtyas.jpg",
          venue: "ONLINE VIA ZOOM",
          instructor: "Emos Arapenta Ginting",
        });
        updatedCount++;
      } else if (nameUpper.includes("GINANJAR")) {
        await ctx.db.patch(g._id, {
          certificateNumber: "MSS-PVOL06-102604",
          certificateImageUrl: "/images/certificates/sertifikat-ginanjar-raganata.jpg",
          venue: "ONLINE VIA ZOOM",
          instructor: "Emos Arapenta Ginting",
        });
        updatedCount++;
      } else if (nameUpper.includes("ZAKI IMAMI")) {
        await ctx.db.patch(g._id, {
          certificateNumber: "MSS-PVOL06-102605",
          certificateImageUrl: "/images/certificates/sertifikat-zaki-imami.jpg",
          venue: "ONLINE VIA ZOOM",
          instructor: "Emos Arapenta Ginting",
        });
        updatedCount++;
      } else if (nameUpper.includes("YUDHA SEPTIAWAN")) {
        await ctx.db.patch(g._id, {
          certificateNumber: "MSS-PVOL06-102606",
          certificateImageUrl: "/images/certificates/sertifikat-yudha-septiawan.jpg",
          venue: "ONLINE VIA ZOOM",
          instructor: "Emos Arapenta Ginting",
        });
        updatedCount++;
      } else if (nameUpper.includes("MUHAMMAD REZA")) {
        await ctx.db.patch(g._id, {
          certificateNumber: "MSS-PVOL06-102607",
          certificateImageUrl: "/images/certificates/sertifikat-muhammad-reza-fathoni.jpg",
          venue: "ONLINE VIA ZOOM",
          instructor: "Emos Arapenta Ginting",
        });
        updatedCount++;
      } else if (nameUpper.includes("JETHRO BRYAN")) {
        await ctx.db.patch(g._id, {
          certificateNumber: "MSS-PVOL06-102608",
          certificateImageUrl: "/images/certificates/sertifikat-jethro-bryan-sitorus.jpg",
          venue: "ONLINE VIA ZOOM",
          instructor: "Emos Arapenta Ginting",
        });
        updatedCount++;
      } else if (nameUpper.includes("TONY FEBRIYANTO")) {
        await ctx.db.patch(g._id, {
          certificateNumber: "MSS-COL23-112601",
          trainingTopic: "Commissioning in Oil & Gas and Power Plant Project",
          completionDate: "13 November 2026",
          trainingCategory: "Commissioning & Engineering",
          certificateImageUrl: "/images/certificates/sertifikat-tony-febriyanto.jpg",
          venue: "ONLINE VIA ZOOM",
          instructor: "Emos Arapenta Ginting",
          notes: "Menyelesaikan program pelatihan teknis Commissioning in Oil & Gas and Power Plant Project secara Online via Zoom.",
        });
        updatedCount++;
      } else if (nameUpper.includes("ARNALDO")) {
        await ctx.db.patch(g._id, {
          certificateNumber: "MSS-COL23-112602",
          trainingTopic: "Commissioning in Oil & Gas and Power Plant Project",
          completionDate: "13 November 2026",
          trainingCategory: "Commissioning & Engineering",
          certificateImageUrl: "/images/certificates/sertifikat-arnaldo.jpg",
          venue: "ONLINE VIA ZOOM",
          instructor: "Emos Arapenta Ginting",
          notes: "Menyelesaikan program pelatihan teknis Commissioning in Oil & Gas and Power Plant Project secara Online via Zoom.",
        });
        updatedCount++;
      }
    }

    // Ensure Tony & Arnaldo are inserted if not present in DB
    const hasTony = graduates.some((g) => g.fullName.toUpperCase().includes("TONY FEBRIYANTO"));
    if (!hasTony) {
      await ctx.db.insert("trainingGraduates", {
        fullName: "TONY FEBRIYANTO",
        completionDate: "13 November 2026",
        trainingTopic: "Commissioning in Oil & Gas and Power Plant Project",
        trainingCategory: "Commissioning & Engineering",
        certificateNumber: "MSS-COL23-112601",
        institution: "Peserta Profesional",
        hours: "32 Jam Pelatihan",
        status: "verified",
        venue: "ONLINE VIA ZOOM",
        instructor: "Emos Arapenta Ginting",
        certificateImageUrl: "/images/certificates/sertifikat-tony-febriyanto.jpg",
        notes: "Menyelesaikan program pelatihan teknis Commissioning in Oil & Gas and Power Plant Project secara Online via Zoom.",
        createdAt: Date.now() - 1000,
      });
      updatedCount++;
    }

    const hasArnaldo = graduates.some((g) => g.fullName.toUpperCase().includes("ARNALDO"));
    if (!hasArnaldo) {
      await ctx.db.insert("trainingGraduates", {
        fullName: "ARNALDO",
        completionDate: "13 November 2026",
        trainingTopic: "Commissioning in Oil & Gas and Power Plant Project",
        trainingCategory: "Commissioning & Engineering",
        certificateNumber: "MSS-COL23-112602",
        institution: "Peserta Profesional",
        hours: "32 Jam Pelatihan",
        status: "verified",
        venue: "ONLINE VIA ZOOM",
        instructor: "Emos Arapenta Ginting",
        certificateImageUrl: "/images/certificates/sertifikat-arnaldo.jpg",
        notes: "Menyelesaikan program pelatihan teknis Commissioning in Oil & Gas and Power Plant Project secara Online via Zoom.",
        createdAt: Date.now(),
      });
      updatedCount++;
    }

    return { updatedCount };
  },
});

export const addGraduate = mutation({
  args: {
    fullName: v.string(),
    completionDate: v.string(),
    trainingTopic: v.string(),
    trainingCategory: v.optional(v.string()),
    certificateNumber: v.string(),
    institution: v.optional(v.string()),
    grade: v.optional(v.string()),
    hours: v.optional(v.string()),
    notes: v.optional(v.string()),
    certificateImageUrl: v.optional(v.string()),
    venue: v.optional(v.string()),
    instructor: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const existing = await ctx.db
      .query("trainingGraduates")
      .withIndex("by_certificateNumber", (q) =>
        q.eq("certificateNumber", args.certificateNumber.trim())
      )
      .first();

    if (existing) {
      throw new Error(`Nomor sertifikat ${args.certificateNumber} sudah terdaftar.`);
    }

    const graduateId = await ctx.db.insert("trainingGraduates", {
      fullName: args.fullName.trim(),
      completionDate: args.completionDate.trim(),
      trainingTopic: args.trainingTopic.trim(),
      trainingCategory: args.trainingCategory?.trim(),
      certificateNumber: args.certificateNumber.trim(),
      institution: args.institution?.trim(),
      grade: args.grade?.trim(),
      hours: args.hours?.trim(),
      status: "verified",
      notes: args.notes?.trim(),
      certificateImageUrl: args.certificateImageUrl?.trim(),
      venue: args.venue?.trim(),
      instructor: args.instructor?.trim(),
      createdAt: Date.now(),
    });

    return graduateId;
  },
});
