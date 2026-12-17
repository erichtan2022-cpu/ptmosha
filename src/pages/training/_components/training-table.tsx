import { motion } from "motion/react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

type Training = {
  no: number;
  topic: string;
  duration: string;
  mode: string;
  notes: string;
};

const TRAININGS: Training[] = [
  { no: 1, topic: "BOOTCAMP PROYEK KARBON (9+ Sesi Live & Intensif)", duration: "9 Pertemuan (16 Des 2026 – 20 Jan 2027)", mode: "Online", notes: "Live Zoom Meeting – Promo Rp 3.100.000 (Coret Rp 5 Juta)" },
  { no: 2, topic: "BOOTCAMP SUSTAINABILITY REPORTING (9+ Sesi Live & Intensif)", duration: "9 Pertemuan (18 Des 2026 – 23 Jan 2027)", mode: "Online", notes: "Live Zoom Meeting – Promo Rp 3.100.000 (Coret Rp 5 Juta)" },
  { no: 3, topic: "Training Offline Basic Statistics For Industries (SPC & Minitab)", duration: "2 x 2,5 jam (28 – 29 November 2026)", mode: "Offline Batam", notes: "18.30 – 21.00 WIB (Ruko Bukit Kemuning DD3 No. 02, Batam) – Rp 600.000" },
  { no: 4, topic: "Commissioning Fasilitas Oil & Gas dan Pembangkit Listrik (Online)", duration: "1 x 3,5 jam (Jumat, 8 Januari 2027)", mode: "Online", notes: "Live Google Meet (18.00 – 21.30 WIB) – Rp 600.000" },
  { no: 5, topic: "BOOTCAMP CORPORATE ESG STRATEGY & SUSTAINABILITY MANAGEMENT (8+ Sesi Live & Intensif)", duration: "8+ Sesi Live (Mulai 6 Nov 2026)", mode: "Online", notes: "Live Zoom Meeting – Promo Rp 3.100.000 (Coret Rp 5 Juta)" },
  { no: 6, topic: "HOMER PRO - Desain, Simulasi & Analisis PLTS Hybrid Menggunakan HOMER Pro", duration: "1 x 3 jam (Senin, 28 Desember 2026)", mode: "Online", notes: "Live Online Google Meet (18.30 – 21.30 WIB) – Rp 300.000" },
  { no: 7, topic: "Pengenalan, Desain & Commissioning PLTS (Sistem Pembangkit Listrik Tenaga Surya)", duration: "1 x 3,5 jam (Minggu, 13 Desember 2026)", mode: "Online", notes: "Google Meet / Zoom (Penyelenggara PT Mosha & Masebi) – Rp 300.000" },
  { no: 6, topic: "Commissioning Oil & Gas dan Sistem Pembangkit Listrik", duration: "2 x 5 jam (26-27 Sept 2026)", mode: "Offline (Tatap muka)", notes: "4 hingga 12 peserta (Batam) – Rp 1.500.000" },
  { no: 6, topic: "Commissioning Oil & Gas dan Sistem Pembangkit Listrik", duration: "2 x 2,5 jam", mode: "Online", notes: "Rp 500.000" },
  { no: 7, topic: "Commissioning Mechanical & Piping", duration: "2 x 2,5 jam", mode: "Online", notes: "-" },
  { no: 8, topic: "Commissioning Electrical & Instrument", duration: "2 x 2,5 jam", mode: "Online", notes: "-" },
  { no: 9, topic: "Tube Fitting & Tube Bending", duration: "2 x 5 jam", mode: "Online & Offline", notes: "-" },
  { no: 10, topic: "PLTS - Pembangkit Listrik Tenaga Surya (Teori)", duration: "2 x 2,5 jam", mode: "Online", notes: "-" },
  { no: 11, topic: "PLTS - Pembangkit Listrik Tenaga Surya (Teori & Praktik)", duration: "3 x 2,5 jam", mode: "Online & Offline", notes: "-" },
  { no: 12, topic: "PLTS - Training dan Sertifikasi", duration: "3 x 5 jam", mode: "Online & Offline", notes: "Sertifikasi KEBTKE" },
  { no: 13, topic: "PV Syst/Helioscope - Design PLTS", duration: "2 x 2,5 jam", mode: "Online", notes: "-" },
  { no: 14, topic: "Waste Management", duration: "-", mode: "-", notes: "-" },
  { no: 15, topic: "Audit Energy & Energy Management", duration: "-", mode: "Online & Offline", notes: "-" },
  { no: 16, topic: "Green House Gas (GHG) Emission Accounting & Reporting", duration: "2 x 2,5 jam", mode: "Online", notes: "-" },
  { no: 17, topic: "Green House Gas (GHG) Emission Accounting & Reporting", duration: "2 x 5 jam", mode: "Offline (Tatap muka)", notes: "Minimal 8 peserta" },
  { no: 18, topic: "Environment, Social, Governance (ESG)", duration: "-", mode: "Online & Offline", notes: "Sertifikasi BNSP" },
  { no: 19, topic: "Environment, Social, Governance, Risk & Compliance (ESGRC)", duration: "-", mode: "Online & Offline", notes: "Sertifikasi BNSP" },
  { no: 20, topic: "Project Management Professional (PMP)", duration: "-", mode: "Online & Offline", notes: "Sertifikasi BNSP" },
  { no: 21, topic: "Microsoft Project - Project Management", duration: "2 x 2 jam", mode: "Online", notes: "-" },
  { no: 22, topic: "Drafter / Autocad", duration: "2 x 2,5 jam", mode: "Online", notes: "-" },
  { no: 23, topic: "Continuous Improvement", duration: "2 x 2,5 jam", mode: "Online", notes: "-" },
  { no: 24, topic: "Continuous Improvement", duration: "2 x 5 jam", mode: "Offline (Tatap muka)", notes: "7 hingga 12 peserta" },
  { no: 25, topic: "Statistic (Minitab)", duration: "2 x 2,5 jam", mode: "Online", notes: "-" },
  { no: 26, topic: "Statistic (Minitab)", duration: "2 x 5 jam", mode: "Offline (Tatap muka)", notes: "7 hingga 12 peserta" },
  { no: 27, topic: "K3 Umum", duration: "-", mode: "Online & Offline", notes: "-" },
  { no: 28, topic: "K3 Listrik", duration: "-", mode: "Online & Offline", notes: "-" },
  { no: 29, topic: "K3 Alat Angkut", duration: "-", mode: "Online & Offline", notes: "-" },
  { no: 30, topic: "K3 dan Sertifikasi BNSP", duration: "-", mode: "Online & Offline", notes: "Sertifikasi BNSP" },
  { no: 31, topic: "Design Website", duration: "-", mode: "Online & Offline", notes: "-" },
  { no: 32, topic: "Corporate & Leadership Training", duration: "-", mode: "Online & Offline", notes: "-" },
  { no: 33, topic: "Soft Skills & Public Training", duration: "-", mode: "Online & Offline", notes: "-" },
  { no: 34, topic: "Executive Coaching", duration: "-", mode: "Online & Offline", notes: "-" },
  { no: 35, topic: "Microsoft Apps & AI Training", duration: "-", mode: "Online & Offline", notes: "-" },
  { no: 36, topic: "Headhunter & HR Consulting", duration: "-", mode: "Online & Offline", notes: "-" },
  { no: 37, topic: "Supply Chain Management, Shipping & Logistics", duration: "-", mode: "Online & Offline", notes: "-" },
  { no: 38, topic: "Sertifikasi Kompetensi Pembangkit Listrik Tenaga Sampah (PLTSa)", duration: "-", mode: "Online & Offline", notes: "-" },
  { no: 39, topic: "Sertifikasi Kompetensi Sektor Instalasi Pembangkit Listrik (IPTL)", duration: "-", mode: "Online & Offline", notes: "-" },
  { no: 40, topic: "Sertifikasi Kompetensi Sektor Pembangkit Listrik Tenaga Diesel (PLTD)", duration: "-", mode: "Online & Offline", notes: "-" },
  { no: 41, topic: "Sertifikasi Kompetensi Auditor Energi dan Manajer Energi", duration: "-", mode: "Online & Offline", notes: "-" },
  { no: 42, topic: "Sertifikasi Ahli Daur Hidup (Life Cycle Assessment - LCA)", duration: "-", mode: "Online & Offline", notes: "-" },
  { no: 43, topic: "Sertifikasi Keahlian Penghitungan Nilai Daur Hidup (KPLCA)", duration: "-", mode: "Online & Offline", notes: "-" },
  { no: 44, topic: "Sertifikasi Sistem Informasi Geografis", duration: "-", mode: "Online & Offline", notes: "-" },
  { no: 45, topic: "Sertifikasi Microsoft Office", duration: "-", mode: "Online & Offline", notes: "-" },
  { no: 46, topic: "Sertifikasi Autodesk", duration: "-", mode: "Online & Offline", notes: "-" },
];

function modeBadgeClass(mode: string) {
  if (mode === "Online") return "bg-blue-100 text-blue-700 border-blue-200";
  if (mode.startsWith("Offline")) return "bg-amber-100 text-amber-700 border-amber-200";
  if (mode === "Online & Offline") return "bg-emerald-100 text-emerald-700 border-emerald-200";
  return "bg-muted text-muted-foreground border-border";
}

export default function TrainingTable() {
  return (
    <section className="py-16 lg:py-24 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5 }}
        >
          <div className="rounded-xl border border-border bg-card shadow-sm overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="bg-secondary hover:bg-secondary">
                  <TableHead className="w-16 text-center font-semibold text-foreground">No</TableHead>
                  <TableHead className="min-w-[280px] font-semibold text-foreground">Topik Training</TableHead>
                  <TableHead className="w-32 font-semibold text-foreground">Durasi</TableHead>
                  <TableHead className="w-44 font-semibold text-foreground">Online / Offline</TableHead>
                  <TableHead className="min-w-[200px] font-semibold text-foreground">Keterangan</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {TRAININGS.map((t) => (
                  <TableRow key={t.no}>
                    <TableCell className="text-center font-medium text-muted-foreground">
                      {t.no}
                    </TableCell>
                    <TableCell className="font-medium text-foreground">
                      {t.topic}
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {t.duration}
                    </TableCell>
                    <TableCell>
                      {t.mode === "-" ? (
                        <span className="text-muted-foreground">-</span>
                      ) : (
                        <Badge variant="outline" className={`whitespace-nowrap ${modeBadgeClass(t.mode)}`}>
                          {t.mode}
                        </Badge>
                      )}
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {t.notes === "Sertifikasi BNSP" || t.notes === "Sertifikasi KEBTKE" ? (
                        <Badge variant="outline" className="bg-accent/10 text-accent border-accent/20 whitespace-nowrap">
                          {t.notes}
                        </Badge>
                      ) : (
                        t.notes
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
