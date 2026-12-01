import { useState, type FormEvent } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Linkedin,
  Mail,
  Menu,
  X,
} from 'lucide-react';
import {
  HERO_HIGHLIGHTS,
  PERSONAL_TRAITS,
  PORTFOLIO_WORKS,
  PROFILE_INFO,
  SKILLS_LIST,
  type PortfolioWork,
} from './data/portfolioData';
import { ResilientImage } from './components/ResilientImage';
import { WorkLightboxModal } from './components/WorkLightboxModal';

type SkillFilter = 'Semua' | 'Jurnalistik' | 'Komunikasi Digital';
type WorkFilter = 'Semua Karya' | 'News Writing' | 'Field Reporting' | 'Digital Content';

const MARQUEE_ITEMS = [
  'News Writing',
  'Article Writing',
  'Journalism',
  'Field Reporting',
  'Content Creation',
  'Digital Communication',
];

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [skillFilter, setSkillFilter] = useState<SkillFilter>('Semua');
  const [workFilter, setWorkFilter] = useState<WorkFilter>('Semua Karya');
  const [selectedWork, setSelectedWork] = useState<PortfolioWork | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Quick message composer state
  const [senderName, setSenderName] = useState('');
  const [messageSubject, setMessageSubject] = useState('');
  const [messageBody, setMessageBody] = useState('');
  const [formFeedback, setFormFeedback] = useState<string | null>(null);

  const filteredSkills =
    skillFilter === 'Semua'
      ? SKILLS_LIST
      : SKILLS_LIST.filter((skill) => skill.category === skillFilter);

  const filteredWorks =
    workFilter === 'Semua Karya'
      ? PORTFOLIO_WORKS
      : PORTFOLIO_WORKS.filter((work) => work.category === workFilter);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE_INFO.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      window.location.href = `mailto:${PROFILE_INFO.email}`;
    }
  };

  const handleJumpToContactWithSubject = (subject: string) => {
    setMessageSubject(subject);
    const contactEl = document.getElementById('kontak');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSendMailto = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const cleanName = senderName.trim();
    const cleanSubject = messageSubject.trim() || 'Kolaborasi & Komunikasi Digital';
    const cleanBody = messageBody.trim();

    if (!cleanName || !cleanBody) {
      setFormFeedback('Mohon lengkapi nama dan isi pesan terlebih dahulu.');
      return;
    }

    const fullSubject = `${cleanSubject} — dari ${cleanName}`;
    const fullBody = `Halo Qisthina,\n\n${cleanBody}\n\nSalam hangat,\n${cleanName}`;
    const mailtoHref = `mailto:${PROFILE_INFO.email}?subject=${encodeURIComponent(
      fullSubject
    )}&body=${encodeURIComponent(fullBody)}`;

    setFormFeedback('Membuka aplikasi email Anda dengan draf pesan siap kirim.');
    window.location.href = mailtoHref;
  };

  return (
    <div className="min-h-screen bg-[#FFF9FA] text-[#2B1B20]">
      {/* Sticky Top Bar — Strictly 3 Zones */}
      <header className="sticky top-0 z-40 border-b border-[#ECD8DD] bg-[#FFF9FA]/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6 lg:px-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#beranda"
            className="font-editorial text-lg font-semibold tracking-tight text-[#2B1B20] transition-colors duration-150 hover:text-[#9E4E60] sm:text-xl whitespace-nowrap shrink-0"
          >
            {PROFILE_INFO.shortBrand}
          </a>

          {/* Zone 2: 4 Single-line Navigation Links */}
          <nav
            aria-label="Navigasi utama"
            className="hidden items-center gap-7 text-sm font-medium text-[#675057] md:flex"
          >
            <a
              href="#tentang"
              className="py-1 underline-offset-4 transition-colors duration-150 hover:text-[#2B1B20] hover:underline whitespace-nowrap shrink-0"
            >
              Tentang
            </a>
            <a
              href="#keahlian"
              className="py-1 underline-offset-4 transition-colors duration-150 hover:text-[#2B1B20] hover:underline whitespace-nowrap shrink-0"
            >
              Keahlian
            </a>
            <a
              href="#karya"
              className="py-1 underline-offset-4 transition-colors duration-150 hover:text-[#2B1B20] hover:underline whitespace-nowrap shrink-0"
            >
              Karya
            </a>
            <a
              href="#kontak"
              className="py-1 underline-offset-4 transition-colors duration-150 hover:text-[#2B1B20] hover:underline whitespace-nowrap shrink-0"
            >
              Kontak
            </a>
          </nav>

          {/* Zone 3: 1 Primary CTA on Desktop + Compact Mobile Drawer Trigger */}
          <div className="flex items-center gap-2 shrink-0">
            <a
              href="#kontak"
              className="hidden min-h-[40px] items-center justify-center rounded-lg bg-[#9E4E60] px-4 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#7E3647] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E4E60] sm:inline-flex whitespace-nowrap shrink-0"
            >
              Hubungi Saya
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#ECD8DD] bg-white text-[#2B1B20] transition-colors duration-150 hover:bg-[#FDF0F3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E4E60] md:hidden"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <nav
            id="mobile-navigation"
            aria-label="Navigasi seluler"
            className="border-t border-[#ECD8DD] bg-white px-4 py-4 md:hidden"
          >
            <div className="flex flex-col gap-1">
              {[
                { href: '#tentang', label: 'Tentang' },
                { href: '#keahlian', label: 'Keahlian' },
                { href: '#karya', label: 'Karya' },
                { href: '#kontak', label: 'Kontak' },
              ].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium text-[#2B1B20] transition-colors hover:bg-[#FDF0F3]"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </nav>
        )}
      </header>

      <main>
        {/* 1. Split-Screen Editorial Hero */}
        <section id="beranda" className="mx-auto max-w-6xl px-4 pb-12 pt-8 sm:px-6 sm:pt-12 lg:px-8 lg:pt-16">
          <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Left Column: Typographic Hierarchy */}
            <div className="flex flex-col justify-between rounded-2xl border border-[#ECD8DD] bg-white p-6 sm:p-10 lg:col-span-7">
              <div>
                <p className="text-xs font-medium text-[#9E4E60] sm:text-sm">
                  {PROFILE_INFO.program} ({PROFILE_INFO.programIndonesian})
                  <span aria-hidden="true"> · </span>
                  {PROFILE_INFO.university}
                </p>

                <h1 className="font-editorial mt-4 text-3xl font-semibold leading-[1.14] tracking-tight text-[#2B1B20] sm:text-5xl">
                  Merangkai Berita dengan Disiplin, Menyapa Publik dengan Hangat.
                </h1>

                <p className="mt-5 max-w-xl text-base leading-relaxed text-[#675057]">
                  Halo, saya <strong className="font-semibold text-[#2B1B20]">{PROFILE_INFO.fullName}</strong>.
                  Mahasiswa Humas dan Komunikasi Digital UNJ yang gemar menulis berita, turun meliput
                  di lapangan, dan meracik konten digital—dibalut etos kerja yang rapi, ramah ke
                  narasumber, serta sedikit selera humor agar ruang redaksi tetap hidup.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="#karya"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#9E4E60] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#7E3647] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E4E60] whitespace-nowrap shrink-0"
                >
                  <span>Lihat Karya Pilihan</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href={`mailto:${PROFILE_INFO.email}`}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#ECD8DD] bg-[#FFF9FA] px-5 py-3 text-sm font-medium text-[#2B1B20] transition-colors duration-150 hover:bg-[#FDF0F3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E4E60] whitespace-nowrap shrink-0"
                >
                  <Mail className="h-4 w-4 text-[#9E4E60]" aria-hidden="true" />
                  <span>{PROFILE_INFO.email}</span>
                </a>
              </div>
            </div>

            {/* Right Column: Matching-Height Portrait */}
            <div className="lg:col-span-5">
              <div className="h-full overflow-hidden rounded-2xl border border-[#ECD8DD] bg-[#FDF0F3]">
                <ResilientImage
                  src={PROFILE_INFO.heroImage}
                  alt={PROFILE_INFO.heroImageAlt}
                  fallbackTitle={PROFILE_INFO.fullName}
                  className="aspect-[4/3] w-full object-cover object-top lg:h-full"
                />
              </div>
            </div>
          </div>

          {/* Full-width 4-Column Highlight Strip Below Hero Split */}
          <div className="mt-6 grid grid-cols-1 divide-y divide-[#ECD8DD] overflow-hidden rounded-2xl border border-[#ECD8DD] bg-white sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
            {HERO_HIGHLIGHTS.map((item) => (
              <div key={item.label} className="p-5 sm:p-6">
                <p className="text-xs font-medium text-[#9E4E60]">{item.label}</p>
                <p className="mt-1.5 text-base font-semibold text-[#2B1B20]">{item.value}</p>
                <p className="mt-0.5 text-xs text-[#675057]">{item.note}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Subtle Editorial Marquee Divider */}
        <div
          aria-hidden="true"
          className="overflow-hidden border-y border-[#ECD8DD] bg-[#FDF0F3] py-3.5 text-xs font-medium tracking-wide text-[#7E3647]"
        >
          <div className="animate-marquee">
            {[0, 1].map((dupIdx) => (
              <div key={dupIdx} className="flex shrink-0 items-center gap-6 pr-6">
                {MARQUEE_ITEMS.map((item) => (
                  <span key={`${dupIdx}-${item}`} className="flex items-center gap-6 whitespace-nowrap">
                    <span>{item}</span>
                    <span className="text-[#C98A97]">·</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* 2. Tentang & Gaya Personal */}
        <section id="tentang" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Intro */}
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-wide text-[#9E4E60]">
                Profil &amp; Gaya Personal
              </p>
              <h2 className="font-editorial mt-2 text-3xl font-semibold tracking-tight text-[#2B1B20] sm:text-4xl">
                Serius Mengawal Fakta, Ramah dalam Bercerita.
              </h2>
              <p className="mt-5 text-[15px] leading-relaxed text-[#675057]">
                Sebagai mahasiswa <strong className="font-semibold text-[#2B1B20]">Public Relations and Digital Communication</strong> di
                Universitas Negeri Jakarta, saya percaya komunikasi publik yang efektif selalu lahir dari
                dua hal: ketelitian jurnalistik dan empati terhadap audiens.
              </p>
              <p className="mt-4 text-[15px] leading-relaxed text-[#675057]">
                Di ruang kuliah maupun di lapangan, saya menjaga ritme kerja yang terencana tanpa
                membuat suasana terasa tegang. Bagi saya, tim yang nyaman diajak tertawa sejenak
                biasanya justru menghasilkan tulisan dan kampanye paling jernih.
              </p>

              <div className="mt-8 rounded-2xl border border-[#ECD8DD] bg-[#FDF0F3] p-6">
                <p className="font-editorial text-lg italic leading-relaxed text-[#2B1B20]">
                  “Menulis berita melatih saya jujur pada data; komunikasi digital melatih saya peka
                  pada rasa pembaca.”
                </p>
                <p className="mt-3 text-xs font-medium text-[#7E3647]">
                  Qisthina Jamalina Yahnah · Mahasiswa Humas &amp; Komunikasi Digital UNJ
                </p>
              </div>
            </div>

            {/* Right Editorial Numbered Traits */}
            <div className="rounded-2xl border border-[#ECD8DD] bg-white p-6 sm:p-8 lg:col-span-7">
              <div className="flex items-baseline justify-between border-b border-[#ECD8DD] pb-4">
                <h3 className="text-base font-semibold text-[#2B1B20]">
                  Lima Karakter dalam Berkarya
                </h3>
                <span className="text-xs font-medium text-[#675057] tabular-nums">01 — 05</span>
              </div>

              <div className="divide-y divide-[#ECD8DD]">
                {PERSONAL_TRAITS.map((trait) => (
                  <div
                    key={trait.number}
                    className="grid grid-cols-1 gap-2 py-5 first:pt-5 last:pb-1 sm:grid-cols-12 sm:gap-4"
                  >
                    <div className="sm:col-span-4">
                      <div className="flex items-baseline gap-2.5">
                        <span className="font-editorial text-sm font-semibold text-[#9E4E60] tabular-nums">
                          {trait.number}
                        </span>
                        <h4 className="text-base font-semibold text-[#2B1B20]">{trait.title}</h4>
                      </div>
                      <p className="mt-0.5 pl-7 text-xs text-[#675057]">{trait.subtitle}</p>
                    </div>
                    <p className="pl-7 text-sm leading-relaxed text-[#675057] sm:col-span-8 sm:pl-0">
                      {trait.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 3. Keahlian */}
        <section
          id="keahlian"
          className="border-y border-[#ECD8DD] bg-[#FDF0F3]/65 py-16 lg:py-20"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold tracking-wide text-[#9E4E60]">
                  Kompetensi Inti
                </p>
                <h2 className="font-editorial mt-2 text-3xl font-semibold tracking-tight text-[#2B1B20] sm:text-4xl">
                  Keahlian Jurnalistik &amp; Komunikasi Digital
                </h2>
                <p className="mt-3 text-[15px] leading-relaxed text-[#675057]">
                  Enam bidang praktik yang terus saya asah melalui perkuliahan Humas UNJ, peliputan
                  kegiatan, dan produksi konten media digital.
                </p>
              </div>

              {/* Interactive Segmented Filter Control */}
              <div
                role="group"
                aria-label="Filter kategori keahlian"
                className="inline-flex w-fit items-center gap-1 rounded-xl border border-[#ECD8DD] bg-white p-1"
              >
                {(['Semua', 'Jurnalistik', 'Komunikasi Digital'] as SkillFilter[]).map((tab) => {
                  const isActive = skillFilter === tab;
                  return (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setSkillFilter(tab)}
                      className={`min-h-[40px] rounded-lg px-3.5 py-2 text-xs font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E4E60] whitespace-nowrap shrink-0 ${
                        isActive
                          ? 'bg-[#9E4E60] text-white'
                          : 'text-[#675057] hover:bg-[#FDF0F3] hover:text-[#2B1B20]'
                      }`}
                    >
                      {tab}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filteredSkills.map((skill, index) => (
                <article
                  key={skill.id}
                  className="flex flex-col justify-between rounded-2xl border border-[#ECD8DD] bg-white p-6 transition-transform duration-150 hover:-translate-y-0.5"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-[#675057]">
                      <span className="font-medium text-[#9E4E60]">{skill.category}</span>
                      <span className="tabular-nums">0{index + 1}</span>
                    </div>

                    <h3 className="font-editorial mt-3 text-xl font-semibold text-[#2B1B20]">
                      {skill.title}
                    </h3>
                    <p className="mt-0.5 text-xs font-medium text-[#675057]">
                      {skill.indonesianLabel}
                    </p>

                    <p className="mt-4 text-sm leading-relaxed text-[#675057]">{skill.summary}</p>
                  </div>

                  <p className="mt-6 border-t border-[#ECD8DD] pt-4 text-xs text-[#675057]">
                    {skill.deliverables}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Karya Pilihan (Portfolio) */}
        <section id="karya" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wide text-[#9E4E60]">
                Portofolio &amp; Pengalaman
              </p>
              <h2 className="font-editorial mt-2 text-3xl font-semibold tracking-tight text-[#2B1B20] sm:text-4xl">
                Karya Pilihan
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[#675057]">
                Pilih salah satu karya untuk membaca detail proses penulisan, liputan lapangan,
                hingga konsep komunikasi digitalnya.
              </p>
            </div>

            {/* Portfolio Category Filter */}
            <div
              role="group"
              aria-label="Filter portofolio karya"
              className="flex flex-wrap items-center gap-1 rounded-xl border border-[#ECD8DD] bg-white p-1"
            >
              {(
                ['Semua Karya', 'News Writing', 'Field Reporting', 'Digital Content'] as WorkFilter[]
              ).map((tab) => {
                const isActive = workFilter === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setWorkFilter(tab)}
                    className={`min-h-[40px] rounded-lg px-3.5 py-2 text-xs font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E4E60] whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'bg-[#9E4E60] text-white'
                        : 'text-[#675057] hover:bg-[#FDF0F3] hover:text-[#2B1B20]'
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Bento-Inspired Editorial Grid */}
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredWorks.map((work) => (
              <article
                key={work.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#ECD8DD] bg-white transition-transform duration-150 hover:-translate-y-0.5"
              >
                <button
                  type="button"
                  onClick={() => setSelectedWork(work)}
                  className="flex h-full flex-col text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E4E60]"
                >
                  <div className="overflow-hidden border-b border-[#ECD8DD] bg-[#FDF0F3]">
                    <ResilientImage
                      src={work.imageSrc}
                      alt={work.imageAlt}
                      fallbackTitle={work.title}
                      className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex items-center gap-2 text-xs text-[#675057]">
                        <span className="font-medium text-[#9E4E60]">{work.kicker}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{work.year}</span>
                      </div>

                      <h3 className="font-editorial mt-2.5 text-xl font-semibold text-[#2B1B20] group-hover:text-[#9E4E60] transition-colors duration-150">
                        {work.title}
                      </h3>

                      <p className="mt-3 text-sm leading-relaxed text-[#675057]">{work.summary}</p>
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-[#ECD8DD] pt-4 text-xs font-semibold text-[#9E4E60]">
                      <span>Baca Detail Karya</span>
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                </button>
              </article>
            ))}
          </div>
        </section>

        {/* 5. Kontak & Kolaborasi */}
        <section
          id="kontak"
          className="border-t border-[#ECD8DD] bg-[#FDF0F3]/75 py-16 lg:py-20"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Left Contact Channels */}
              <div className="lg:col-span-5">
                <p className="text-xs font-semibold tracking-wide text-[#9E4E60]">
                  Mari Terhubung
                </p>
                <h2 className="font-editorial mt-2 text-3xl font-semibold tracking-tight text-[#2B1B20] sm:text-4xl">
                  Terbuka untuk Diskusi, Liputan &amp; Kolaborasi.
                </h2>
                <p className="mt-4 text-[15px] leading-relaxed text-[#675057]">
                  Ingin berdiskusi seputar proyek penulisan berita, liputan kegiatan, kampanye
                  komunikasi digital, atau sekadar bertukar sapa? Jangan sungkan untuk menyapa lewat
                  email maupun LinkedIn.
                </p>

                <div className="mt-8 space-y-4">
                  {/* Email Block */}
                  <div className="rounded-2xl border border-[#ECD8DD] bg-white p-5">
                    <p className="text-xs font-medium text-[#675057]">Email Langsung</p>
                    <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
                      <a
                        href={`mailto:${PROFILE_INFO.email}`}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-[#2B1B20] underline-offset-4 hover:text-[#9E4E60] hover:underline break-all"
                      >
                        <Mail className="h-4 w-4 shrink-0 text-[#9E4E60]" aria-hidden="true" />
                        <span>{PROFILE_INFO.email}</span>
                      </a>

                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#ECD8DD] bg-[#FFF9FA] px-3 py-1.5 text-xs font-medium text-[#2B1B20] transition-colors duration-150 hover:bg-[#FDF0F3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E4E60] whitespace-nowrap shrink-0"
                      >
                        {copiedEmail ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-[#7E3647]" aria-hidden="true" />
                            <span>Tersalin</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5 text-[#9E4E60]" aria-hidden="true" />
                            <span>Salin Email</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  {/* LinkedIn Block */}
                  <div className="rounded-2xl border border-[#ECD8DD] bg-white p-5">
                    <p className="text-xs font-medium text-[#675057]">LinkedIn</p>
                    <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
                      <a
                        href={PROFILE_INFO.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sm font-semibold text-[#2B1B20] underline-offset-4 hover:text-[#9E4E60] hover:underline"
                      >
                        <Linkedin className="h-4 w-4 shrink-0 text-[#9E4E60]" aria-hidden="true" />
                        <span>{PROFILE_INFO.linkedinLabel}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-[#675057]" aria-hidden="true" />
                      </a>
                      <span className="text-xs text-[#675057]">Humas &amp; Komunikasi UNJ</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Quick Mailto Composer */}
              <div className="rounded-2xl border border-[#ECD8DD] bg-white p-6 sm:p-8 lg:col-span-7">
                <h3 className="font-editorial text-2xl font-semibold text-[#2B1B20]">
                  Kirim Pesan Cepat
                </h3>
                <p className="mt-1.5 text-sm text-[#675057]">
                  Isi catatan singkat di bawah ini untuk langsung menyiapkan draf email ke{' '}
                  <span className="font-medium text-[#2B1B20]">{PROFILE_INFO.email}</span>.
                </p>

                <form onSubmit={handleSendMailto} className="mt-6 space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="sender-name"
                        className="block text-xs font-semibold text-[#2B1B20]"
                      >
                        Nama Anda
                      </label>
                      <input
                        id="sender-name"
                        type="text"
                        value={senderName}
                        onChange={(e) => {
                          setSenderName(e.target.value);
                          if (formFeedback) setFormFeedback(null);
                        }}
                        placeholder="Misalnya: Nadya Pratama"
                        className="mt-2 min-h-[44px] w-full rounded-lg border border-[#ECD8DD] bg-[#FFF9FA] px-3.5 py-2.5 text-sm text-[#2B1B20] placeholder:text-[#9B8289] focus:border-[#9E4E60] focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="message-subject"
                        className="block text-xs font-semibold text-[#2B1B20]"
                      >
                        Topik / Keperluan
                      </label>
                      <input
                        id="message-subject"
                        type="text"
                        value={messageSubject}
                        onChange={(e) => setMessageSubject(e.target.value)}
                        placeholder="Liputan / Penulisan / Kolaborasi"
                        className="mt-2 min-h-[44px] w-full rounded-lg border border-[#ECD8DD] bg-[#FFF9FA] px-3.5 py-2.5 text-sm text-[#2B1B20] placeholder:text-[#9B8289] focus:border-[#9E4E60] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="message-body"
                      className="block text-xs font-semibold text-[#2B1B20]"
                    >
                      Pesan
                    </label>
                    <textarea
                      id="message-body"
                      rows={4}
                      value={messageBody}
                      onChange={(e) => {
                        setMessageBody(e.target.value);
                        if (formFeedback) setFormFeedback(null);
                      }}
                      placeholder="Ceritakan singkat agenda atau ide kolaborasi yang ingin dibahas..."
                      className="mt-2 w-full rounded-lg border border-[#ECD8DD] bg-[#FFF9FA] px-3.5 py-2.5 text-sm text-[#2B1B20] placeholder:text-[#9B8289] focus:border-[#9E4E60] focus:bg-white focus:outline-none"
                    />
                  </div>

                  {formFeedback && (
                    <p
                      role="status"
                      className="rounded-lg border border-[#ECD8DD] bg-[#FDF0F3] px-4 py-2.5 text-xs font-medium text-[#7E3647]"
                    >
                      {formFeedback}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <button
                      type="submit"
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#9E4E60] px-6 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#7E3647] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E4E60] whitespace-nowrap shrink-0"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>Kirim Lewat Email</span>
                    </button>

                    <span className="text-xs text-[#675057]">
                      Respons ramah &amp; tepat waktu
                    </span>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-[#ECD8DD] bg-white py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 text-xs text-[#675057] sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div>
            <p className="font-semibold text-[#2B1B20]">{PROFILE_INFO.fullName}</p>
            <p className="mt-0.5">
              Public Relations and Digital Communication · {PROFILE_INFO.university}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <a href="#tentang" className="hover:text-[#2B1B20] hover:underline underline-offset-4">
              Tentang
            </a>
            <a href="#keahlian" className="hover:text-[#2B1B20] hover:underline underline-offset-4">
              Keahlian
            </a>
            <a href="#karya" className="hover:text-[#2B1B20] hover:underline underline-offset-4">
              Karya
            </a>
            <a
              href={`mailto:${PROFILE_INFO.email}`}
              className="hover:text-[#2B1B20] hover:underline underline-offset-4"
            >
              Email
            </a>
          </div>
        </div>
      </footer>

      {/* Lightbox Modal for Portfolio Detail */}
      <WorkLightboxModal
        work={selectedWork}
        onClose={() => setSelectedWork(null)}
        onContactClick={handleJumpToContactWithSubject}
      />
    </div>
  );
}
