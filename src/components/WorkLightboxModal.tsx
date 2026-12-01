import { useEffect } from 'react';
import { X, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import type { PortfolioWork } from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';

interface WorkLightboxModalProps {
  work: PortfolioWork | null;
  onClose: () => void;
  onContactClick: (subject: string) => void;
}

export function WorkLightboxModal({ work, onClose, onContactClick }: WorkLightboxModalProps) {
  useEffect(() => {
    if (!work) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [work, onClose]);

  if (!work) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#2B1B20]/70 p-4 backdrop-blur-xs sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-work-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-[#ECD8DD] bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar inside modal */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-[#ECD8DD] bg-white/95 px-5 py-4 backdrop-blur-xs sm:px-8">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#675057]">
            <span className="text-[#9E4E60]">{work.category}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{work.year}</span>
            <span aria-hidden="true">·</span>
            <span>{work.role}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup pratinjau karya"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#ECD8DD] bg-[#FFF9FA] text-[#2B1B20] transition-colors duration-150 hover:bg-[#FDF0F3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E4E60]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Content */}
        <div className="grid grid-cols-1 gap-8 p-5 sm:p-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-xl border border-[#ECD8DD] bg-[#FDF0F3]">
              <ResilientImage
                src={work.imageSrc}
                alt={work.imageAlt}
                fallbackTitle={work.title}
                className="aspect-[4/3] w-full object-cover"
              />
            </div>

            <div className="mt-5 rounded-xl border border-[#ECD8DD] bg-[#FFF9FA] p-5">
              <p className="text-xs font-semibold tracking-wide text-[#9E4E60]">
                {work.sampleExcerptTitle}
              </p>
              <blockquote className="mt-2 font-editorial text-base leading-relaxed italic text-[#2B1B20]">
                {work.sampleExcerpt}
              </blockquote>
            </div>
          </div>

          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="text-sm font-medium text-[#9E4E60]">{work.kicker}</p>
              <h3
                id="modal-work-title"
                className="font-editorial mt-1.5 text-2xl font-semibold text-[#2B1B20] sm:text-3xl"
              >
                {work.title}
              </h3>

              <p className="mt-4 text-[15px] leading-relaxed text-[#675057]">{work.storyContext}</p>

              <div className="mt-6 border-t border-[#ECD8DD] pt-5">
                <h4 className="text-sm font-semibold text-[#2B1B20]">
                  Ruang Lingkup &amp; Kontribusi
                </h4>
                <ul className="mt-3 space-y-3">
                  {work.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[#675057]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#9E4E60]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[#ECD8DD] pt-5">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onContactClick(`Diskusi mengenai ${work.title}`);
                }}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#9E4E60] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#7E3647] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E4E60] whitespace-nowrap shrink-0"
              >
                <span>Diskusikan Karya Ini</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex min-h-[44px] items-center rounded-lg border border-[#ECD8DD] bg-white px-4 py-2.5 text-sm font-medium text-[#2B1B20] transition-colors duration-150 hover:bg-[#FDF0F3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E4E60] whitespace-nowrap shrink-0"
              >
                Kembali ke Portofolio
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
