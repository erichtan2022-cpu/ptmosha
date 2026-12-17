import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { X, CreditCard, MessageCircle, Calendar, ChevronLeft, ChevronRight, Clock } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Button } from "@/components/ui/button.tsx";
import { Badge } from "@/components/ui/badge.tsx";

interface PromoBanner {
  id: string;
  trainingId: string;
  title: string;
  category: string;
  flyerImage: string;
  schedule: string;
  time: string;
  mode: string;
  fee: string;
  badgeText: string;
  themeColor: {
    badgeBg: string;
    border: string;
    bgSoft: string;
    text: string;
    btn: string;
  };
  registerLink: string;
  waLink: string;
}

const PROMO_BANNERS: PromoBanner[] = [
  {
    id: "proyek-karbon",
    trainingId: "proyek-karbon",
    title: "Bootcamp Proyek Karbon (Mencetak Developer Handal Pasar Karbon Nasional & Global)",
    category: "ESG & Sustainability",
    flyerImage: "/images/flyer-proyek-karbon.jpg",
    schedule: "16 Des 2026 – 20 Jan 2027",
    time: "9 Pertemuan · Online Zoom",
    mode: "Online Zoom Meeting",
    fee: "Rp 3.100.000",
    badgeText: "Bootcamp Terbaru",
    themeColor: {
      badgeBg: "bg-green-600",
      border: "border-green-500/25",
      bgSoft: "bg-green-500/10",
      text: "text-green-700 dark:text-green-400",
      btn: "bg-green-600 hover:bg-green-700",
    },
    registerLink: "/pendaftaran-proyek-karbon",
    waLink:
      "https://wa.me/62822268195332?text=Halo%20PT%20Mosha%20Sinalsal%20Solusi,%20saya%20ingin%20mendaftar%20Bootcamp%20Proyek%20Karbon%20(16%20Des%202026%20-%2020%20Jan%202027)%20Rp%203.100.000",
  },
  {
    id: "sustainability-reporting",
    trainingId: "sustainability-reporting",
    title: "Bootcamp Sustainability Reporting (9 Pertemuan Live & Intensif)",
    category: "ESG & Sustainability",
    flyerImage: "/images/flyer-sustainability-reporting.jpg",
    schedule: "18 Des 2026 – 23 Jan 2027",
    time: "9 Pertemuan · Online Zoom",
    mode: "Online Zoom Meeting",
    fee: "Rp 3.100.000",
    badgeText: "Bootcamp Terbaru",
    themeColor: {
      badgeBg: "bg-lime-600",
      border: "border-lime-500/25",
      bgSoft: "bg-lime-500/10",
      text: "text-lime-700 dark:text-lime-400",
      btn: "bg-lime-600 hover:bg-lime-700",
    },
    registerLink: "/pendaftaran-sustainability-reporting",
    waLink:
      "https://wa.me/62822268195332?text=Halo%20PT%20Mosha%20Sinalsal%20Solusi,%20saya%20ingin%20mendaftar%20Bootcamp%20Sustainability%20Reporting%20(18%20Des%202026%20-%2023%20Jan%202027)%20Rp%203.100.000",
  },
  {
    id: "plts-commissioning",
    trainingId: "plts-commissioning",
    title: "Pelatihan Profesional: Pengenalan, Desain & Commissioning PLTS (Sistem Pembangkit Listrik Tenaga Surya)",
    category: "Renewable Energy (PLTS)",
    flyerImage: "/images/plts-commissioning-training.jpg",
    schedule: "Minggu, 13 Des 2026",
    time: "18.30 – 21.30 WIB",
    mode: "Online via Google Meet / Zoom",
    fee: "Rp 300.000",
    badgeText: "Terbaru & Online",
    themeColor: {
      badgeBg: "bg-emerald-600",
      border: "border-emerald-500/25",
      bgSoft: "bg-emerald-500/10",
      text: "text-emerald-600 dark:text-emerald-400",
      btn: "bg-emerald-600 hover:bg-emerald-700",
    },
    registerLink: "/pendaftaran?training=plts-commissioning",
    waLink:
      "https://wa.me/62822268195332?text=Halo%20PT%20Mosha%20Sinalsal%20Solusi,%20saya%20ingin%20mendaftar%20Pelatihan%20Pengenalan,%20Desain%20%26%20Commissioning%20PLTS%2013%20Desember%202026%20Rp%20300.000",
  },
  {
    id: "basic-statistics",
    trainingId: "basic-statistics-for-industries",
    title: "Training Offline Basic Statistics For Industries (SPC & Minitab)",
    category: "Industrial Quality & Engineering",
    flyerImage: "/images/flyer-basic-statistics-for-industries.jpg",
    schedule: "Sabtu & Minggu, 28–29 Nov 2026",
    time: "18.30 – 21.00 WIB",
    mode: "Offline Tatap Muka Batam",
    fee: "Rp 600.000",
    badgeText: "Tatap Muka Batam",
    themeColor: {
      badgeBg: "bg-blue-600",
      border: "border-blue-500/25",
      bgSoft: "bg-blue-500/10",
      text: "text-blue-600 dark:text-blue-400",
      btn: "bg-blue-600 hover:bg-blue-700",
    },
    registerLink: "/pendaftaran?training=basic-statistics-for-industries",
    waLink:
      "https://wa.me/62822268195332?text=Halo%20PT%20Mosha%20Sinalsal%20Solusi,%20saya%20ingin%20mendaftar%20Training%20Basic%20Statistics%20For%20Industries%20Rp%20600.000",
  },
  {
    id: "homer-pro",
    trainingId: "homer-pro",
    title: "Training HOMER PRO – Desain, Simulasi & Analisis PLTS Hybrid",
    category: "Renewable Energy (PLTS)",
    flyerImage: "/images/flyer-homer-pro.jpg",
    schedule: "Senin, 28 Des 2026",
    time: "18.30 – 21.30 WIB",
    mode: "Online via Google Meet",
    fee: "Rp 300.000",
    badgeText: "Online Class",
    themeColor: {
      badgeBg: "bg-blue-600",
      border: "border-blue-500/25",
      bgSoft: "bg-blue-500/10",
      text: "text-blue-600 dark:text-blue-400",
      btn: "bg-blue-600 hover:bg-blue-700",
    },
    registerLink: "/pendaftaran?training=homer-pro",
    waLink:
      "https://wa.me/62822268195332?text=Halo%20PT%20Mosha%20Sinalsal%20Solusi,%20saya%20ingin%20mendaftar%20Training%20HOMER%20Pro%2028%20Desember%202026%20Rp%20300.000",
  },
  {
    id: "commissioning-oil-gas",
    trainingId: "commissioning-oil-gas-pembangkit-online",
    title: "Training Online Commissioning Fasilitas Oil & Gas dan Pembangkit Listrik",
    category: "Commissioning & Engineering",
    flyerImage: "/images/flyer-commissioning-oil-gas.jpg",
    schedule: "Jumat, 8 Jan 2027",
    time: "18.00 – 21.30 WIB",
    mode: "Online Google Meet",
    fee: "Rp 600.000",
    badgeText: "Online Class",
    themeColor: {
      badgeBg: "bg-orange-600",
      border: "border-orange-500/25",
      bgSoft: "bg-orange-500/10",
      text: "text-orange-600 dark:text-orange-400",
      btn: "bg-orange-600 hover:bg-orange-700",
    },
    registerLink: "/pendaftaran?training=commissioning-oil-gas-pembangkit-online",
    waLink:
      "https://wa.me/62822268195332?text=Halo%20PT%20Mosha%20Sinalsal%20Solusi,%20saya%20ingin%20mendaftar%20Training%20Commissioning%20Oil%20%26%20Gas%20%26%20Pembangkit%20Online%208%20Januari%202027%20Rp%20600.000",
  },
];

export default function PromoPopup() {
  const [open, setOpen] = useState(false);
  const [currentIdx, setCurrentIdx] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => setOpen(true), 800);
    return () => clearTimeout(timer);
  }, []);

  const currentPromo = PROMO_BANNERS[currentIdx];

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIdx((prev) => (prev === 0 ? PROMO_BANNERS.length - 1 : prev - 1));
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIdx((prev) => (prev === PROMO_BANNERS.length - 1 ? 0 : prev + 1));
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[100] bg-black/75 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          />

          {/* Modal */}
          <motion.div
            key="modal"
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="fixed inset-0 z-[101] flex items-center justify-center p-3 sm:p-4 pointer-events-none overflow-y-auto"
          >
            <div className="relative pointer-events-auto max-w-sm sm:max-w-md w-full my-auto">
              {/* Close button */}
              <button
                onClick={() => setOpen(false)}
                className="absolute -top-3 -right-3 z-30 flex items-center justify-center w-8 h-8 rounded-full bg-white dark:bg-slate-800 text-gray-700 dark:text-gray-200 shadow-xl hover:bg-gray-100 dark:hover:bg-slate-700 transition-colors cursor-pointer border border-border"
                aria-label="Tutup"
              >
                <X className="size-4" />
              </button>

              {/* Card Container */}
              <div className="rounded-2xl overflow-hidden shadow-2xl bg-card border border-border/80 flex flex-col max-h-[90vh]">
                {/* Header Banner Slide Navigator */}
                <div className="relative group overflow-hidden bg-black/90">
                  <Link
                    to={currentPromo.registerLink}
                    onClick={() => setOpen(false)}
                    className="block relative overflow-hidden"
                  >
                    <img
                      src={currentPromo.flyerImage}
                      alt={currentPromo.title}
                      className="w-full h-auto max-h-[58vh] object-contain mx-auto block transition-transform duration-300 group-hover:scale-[1.01]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-4">
                      <span className={`${currentPromo.themeColor.btn} text-white font-extrabold text-xs px-3.5 py-1.5 rounded-full shadow-lg`}>
                        Klik untuk Daftar Online
                      </span>
                    </div>
                  </Link>

                  {/* Left Navigation Arrow */}
                  <button
                    onClick={handlePrev}
                    aria-label="Banner Sebelumnya"
                    className="absolute left-2 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-black/60 hover:bg-black/85 text-white flex items-center justify-center backdrop-blur-sm transition-all shadow-md cursor-pointer border border-white/20"
                  >
                    <ChevronLeft className="size-5" />
                  </button>

                  {/* Right Navigation Arrow */}
                  <button
                    onClick={handleNext}
                    aria-label="Banner Berikutnya"
                    className="absolute right-2 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-black/60 hover:bg-black/85 text-white flex items-center justify-center backdrop-blur-sm transition-all shadow-md cursor-pointer border border-white/20"
                  >
                    <ChevronRight className="size-5" />
                  </button>

                  {/* Indicators / Dots */}
                  <div className="absolute bottom-2 left-0 right-0 z-20 flex items-center justify-center gap-1.5 pointer-events-auto">
                    {PROMO_BANNERS.map((banner, index) => (
                      <button
                        key={banner.id}
                        onClick={(e) => {
                          e.stopPropagation();
                          setCurrentIdx(index);
                        }}
                        aria-label={`Lihat banner ${index + 1}`}
                        className={`h-2 rounded-full transition-all cursor-pointer ${
                          index === currentIdx
                            ? "w-6 bg-white shadow-md"
                            : "w-2 bg-white/50 hover:bg-white/80"
                        }`}
                      />
                    ))}
                  </div>
                </div>

                {/* Training Details Strip */}
                <div className={`${currentPromo.themeColor.bgSoft} border-t border-border px-3.5 py-2.5 flex items-center justify-between text-xs`}>
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-1.5 text-foreground font-bold">
                      <Calendar className="size-3.5 text-muted-foreground" />
                      <span>{currentPromo.schedule}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-muted-foreground text-[11px]">
                      <Clock className="size-3" />
                      <span>{currentPromo.time}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge className={`${currentPromo.themeColor.badgeBg} text-white font-extrabold text-xs px-2.5 py-0.5`}>
                      {currentPromo.fee}
                    </Badge>
                  </div>
                </div>

                {/* Bottom Actions */}
                <div className="p-3 sm:p-4 bg-card border-t border-border flex flex-col sm:flex-row items-center gap-2">
                  <Link
                    to={currentPromo.registerLink}
                    onClick={() => setOpen(false)}
                    className="w-full sm:flex-1"
                  >
                    <Button className={`w-full ${currentPromo.themeColor.btn} text-white font-bold shadow-md cursor-pointer text-xs sm:text-sm h-10`}>
                      <CreditCard className="size-4 mr-1.5" />
                      Daftar Sekarang
                    </Button>
                  </Link>
                  <a
                    href={currentPromo.waLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto"
                  >
                    <Button
                      variant="outline"
                      className="w-full border-emerald-600 text-emerald-700 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 text-xs sm:text-sm h-10 cursor-pointer"
                    >
                      <MessageCircle className="size-4 mr-1.5 text-emerald-600" />
                      WhatsApp
                    </Button>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
