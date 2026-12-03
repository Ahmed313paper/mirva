import React from 'react';
import type {Locale} from '../config/i18n';
import {AhmedPaperIcon} from './AhmedPaperIcon';
import {TayfIcon} from './TayfIcon';

interface MockupProps {
  locale: Locale;
}

export const AhmedsPaperMockup: React.FC<MockupProps> = ({locale}) => {
  const isRtl = locale === 'ar';

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none relative flex h-full min-h-[260px] w-full flex-col justify-between overflow-hidden rounded-xl border border-white/[0.08] bg-[#07090B] p-4 shadow-inner"
    >
      {/* Subtle Crimson Ambient Corner Glow */}
      <div
        className="absolute -top-12 end-0 h-40 w-40 rounded-full opacity-25 blur-3xl"
        style={{backgroundColor: '#E60026'}}
      />

      {/* Top Reader Toolbar */}
      <div
        dir="ltr"
        className="relative z-10 flex items-center justify-between border-b border-white/[0.07] pb-2.5"
      >
        <div className="flex items-center gap-2">
          <AhmedPaperIcon size="xs" />
          <span className="font-latin text-[11px] font-medium text-slate-300">
            Lecture_04_Anatomy.pdf
          </span>
        </div>
        <div className="font-mono-tabular flex items-center gap-2.5 text-[10px] text-slate-400">
          <span>14 / 48</span>
          <span className="text-white/20">|</span>
          <span className="text-[#E60026]">140%</span>
        </div>
      </div>

      {/* Document Viewport + Thumbnail Rail */}
      <div className="relative z-10 my-3 grid flex-1 grid-cols-12 gap-3">
        {/* Mini Page Thumbnails */}
        <div className="col-span-3 hidden flex-col gap-2 border-e border-white/[0.06] pe-2.5 sm:flex">
          <div className="h-12 rounded border border-[#E60026]/60 bg-[#121619] p-1.5">
            <div className="h-1 w-3/4 rounded bg-slate-500/40" />
            <div className="mt-1.5 h-1 w-1/2 rounded bg-slate-600/30" />
          </div>
          <div className="h-12 rounded border border-white/[0.05] bg-[#0D1013] p-1.5 opacity-60">
            <div className="h-1 w-2/3 rounded bg-slate-600/40" />
            <div className="mt-1.5 h-1 w-4/5 rounded bg-slate-700/30" />
          </div>
          <div className="h-12 rounded border border-white/[0.05] bg-[#0D1013] p-1.5 opacity-45">
            <div className="h-1 w-1/2 rounded bg-slate-600/40" />
          </div>
        </div>

        {/* Active PDF Page Canvas */}
        <div className="col-span-12 flex flex-col justify-between rounded-lg border border-white/[0.07] bg-[#101418] p-4 sm:col-span-9">
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <div className="h-2.5 w-2/5 rounded bg-slate-200/80" />
              <span className="font-mono-tabular text-[10px] text-slate-500">
                p. 14
              </span>
            </div>
            <div className="h-1.5 w-full rounded bg-slate-400/20" />
            <div className="h-1.5 w-11/12 rounded bg-slate-400/20" />

            {/* Highlighted Passage + Crimson Laser Annotation */}
            <div className="relative my-2 rounded bg-[#E60026]/12 px-2.5 py-2 border border-[#E60026]/30">
              <div className="h-1.5 w-5/6 rounded bg-slate-200/65" />
              <div className="mt-1.5 h-1.5 w-2/3 rounded bg-slate-200/45" />
              <span
                className="absolute -bottom-1 end-4 h-2.5 w-2.5 rounded-full bg-[#E60026] shadow-[0_0_10px_#E60026]"
              />
            </div>

            <div className="h-1.5 w-4/5 rounded bg-slate-400/15" />
            <div className="h-1.5 w-3/5 rounded bg-slate-400/15" />
          </div>

          <div className="mt-3 flex items-center justify-between pt-2 border-t border-white/[0.05] text-[10px] text-slate-500">
            <span>{isRtl ? 'محلي · بدون إنترنت' : 'Offline · Local Engine'}</span>
            <span className="font-mono-tabular">V3.2</span>
          </div>
        </div>
      </div>

      {/* Bottom 8-Tool Studio Dock */}
      <div className="relative z-10 flex items-center justify-center">
        <div className="flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-[#0D1114] px-3 py-1.5">
          {[0, 1, 2, 3, 4, 5, 6, 7].map((idx) => (
            <span
              key={idx}
              className={`h-2 w-2 rounded-sm ${
                idx === 2
                  ? 'w-4 bg-[#E60026]'
                  : 'bg-slate-600/60'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export const QalamiMockup: React.FC<MockupProps> = ({locale}) => {
  const isRtl = locale === 'ar';

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none relative flex h-full min-h-[260px] w-full flex-col justify-between overflow-hidden rounded-xl border border-white/[0.08] bg-[#07090B] p-4 shadow-inner"
    >
      {/* Subtle Sapphire Ambient Glow */}
      <div
        className="absolute -bottom-10 start-2 h-40 w-40 rounded-full opacity-20 blur-3xl"
        style={{backgroundColor: '#3B82F6'}}
      />

      {/* Minimalist Top Bar */}
      <div className="relative z-10 flex items-center justify-between border-b border-white/[0.07] pb-2.5">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#3B82F6]" />
          <span className="text-[11px] font-medium text-slate-300">
            {isRtl ? 'مسودة الأفكار الصباحية' : 'Morning_Manuscript.md'}
          </span>
        </div>
        <span className="font-mono-tabular text-[10px] text-[#3B82F6]">
          {isRtl ? 'حفظ فوري' : 'Saved'}
        </span>
      </div>

      {/* Distraction-Free Editorial Page */}
      <div className="relative z-10 my-3 flex flex-1 flex-col justify-between rounded-lg border border-white/[0.06] bg-[#0C1014] px-5 py-4">
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <span className="h-3 w-1 rounded-full bg-[#3B82F6]" />
            <div className="h-2.5 w-1/2 rounded bg-slate-100/85" />
          </div>

          <div className="space-y-2 pt-1">
            <div className="h-1.5 w-full rounded bg-slate-400/25" />
            <div className="h-1.5 w-11/12 rounded bg-slate-400/25" />
            <div className="h-1.5 w-4/5 rounded bg-slate-400/20" />
          </div>

          {/* Active Writing Line with Sapphire Caret */}
          <div className="flex items-center gap-1 pt-1">
            <div className="h-1.5 w-3/5 rounded bg-slate-200/70" />
            <span className="h-3.5 w-[2px] rounded-full bg-[#3B82F6] shadow-[0_0_8px_#3B82F6]" />
          </div>
        </div>

        {/* Quiet Bottom Metrics */}
        <div className="mt-4 flex items-center justify-between border-t border-white/[0.06] pt-2.5 font-mono-tabular text-[10px] text-slate-500">
          <span>{isRtl ? '٤٢٠ كلمة · محلي' : '420 words · Local'}</span>
          <span>UTF-8</span>
        </div>
      </div>

      {/* Subtle Bottom Focus Line */}
      <div className="relative z-10 flex items-center justify-between px-1 text-[10px] text-slate-500">
        <span>{isRtl ? 'وضع التركيز التام' : 'Focus Canvas'}</span>
        <span className="font-mono-tabular text-[#3B82F6]">V1.0</span>
      </div>
    </div>
  );
};

export const TayfMockup: React.FC<MockupProps> = ({locale}) => {
  const isRtl = locale === 'ar';

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none relative flex h-full min-h-[260px] w-full flex-col justify-between overflow-hidden rounded-xl border border-white/[0.08] bg-[#07090B] p-4 shadow-inner"
    >
      {/* Subtle Solar-Gold Ambient Corner Glow */}
      <div
        className="absolute -top-10 end-4 h-40 w-40 rounded-full opacity-20 blur-3xl"
        style={{backgroundColor: '#FFB800'}}
      />

      {/* Top Studio Toolbar */}
      <div
        dir="ltr"
        className="relative z-10 flex items-center justify-between border-b border-white/[0.07] pb-2.5"
      >
        <div className="flex items-center gap-2">
          <TayfIcon size="xs" />
          <span className="font-latin text-[11px] font-medium text-slate-300">
            Identity_Canvas.tayf
          </span>
        </div>
        <div className="font-mono-tabular flex items-center gap-2.5 text-[10px] text-slate-400">
          <span>RGB · 16-bit</span>
          <span className="text-white/20">|</span>
          <span className="text-[#FFB800]">100%</span>
        </div>
      </div>

      {/* Layers Rail + Hybrid Vector & Typography Canvas */}
      <div className="relative z-10 my-3 grid flex-1 grid-cols-12 gap-3">
        {/* Layer Stack */}
        <div className="col-span-4 hidden flex-col gap-1.5 border-e border-white/[0.06] pe-2.5 sm:flex">
          <div className="flex items-center justify-between rounded border border-[#FFB800]/55 bg-[#14130D] px-2 py-1.5 text-[9px] text-[#FFB800]">
            <span>{isRtl ? 'طبقة Vector' : 'Vector Path'}</span>
            <span className="h-1.5 w-1.5 rounded-full bg-[#FFB800]" />
          </div>
          <div className="flex items-center justify-between rounded border border-white/[0.06] bg-[#0D1013] px-2 py-1.5 text-[9px] text-slate-400">
            <span>{isRtl ? 'تيبوغرافي' : 'Arabic Type'}</span>
            <span className="h-1.5 w-1.5 rounded-full bg-slate-500/50" />
          </div>
          <div className="flex items-center justify-between rounded border border-white/[0.05] bg-[#0D1013] px-2 py-1.5 text-[9px] text-slate-500">
            <span>{isRtl ? 'تعديل لوني' : 'Color LUT'}</span>
            <span className="h-1.5 w-1.5 rounded-full bg-slate-600/40" />
          </div>
        </div>

        {/* Design Artboard */}
        <div className="col-span-12 flex flex-col justify-between rounded-lg border border-white/[0.07] bg-[#0F1216] p-4 sm:col-span-8">
          <div className="relative flex flex-1 items-center justify-center rounded border border-dashed border-[#FFB800]/30 bg-[#090B0E] p-3">
            {/* Vector bounding box with corner handles */}
            <span className="absolute -top-1 -start-1 h-2 w-2 border border-[#FFB800] bg-[#090B0E]" />
            <span className="absolute -top-1 -end-1 h-2 w-2 border border-[#FFB800] bg-[#090B0E]" />
            <span className="absolute -bottom-1 -start-1 h-2 w-2 border border-[#FFB800] bg-[#090B0E]" />
            <span className="absolute -bottom-1 -end-1 h-2 w-2 border border-[#FFB800] bg-[#090B0E]" />

            <div className="flex flex-col items-center gap-2 text-center">
              <div className="flex items-center gap-2">
                <span className="h-6 w-6 rotate-45 rounded-sm border-2 border-[#FFB800]/90 bg-[#FFB800]/15" />
                <span className="h-6 w-6 rounded-full border border-white/60 bg-white/10" />
              </div>
              <div className="h-1.5 w-24 rounded-full bg-slate-200/75" />
              <div className="h-1 w-16 rounded-full bg-[#FFB800]/70" />
            </div>
          </div>

          <div className="mt-3 flex items-center justify-between border-t border-white/[0.05] pt-2 text-[10px] text-slate-500">
            <span>{isRtl ? 'طبقات · Vector · تيبوغرافي' : 'Layers · Vector · Type'}</span>
            <span className="font-mono-tabular text-[#FFB800]">V1.0</span>
          </div>
        </div>
      </div>

      {/* Bottom Non-Destructive Adjustment Bar */}
      <div className="relative z-10 flex items-center justify-between px-1 text-[10px] text-slate-500">
        <span>{isRtl ? 'تعديل غير تدميري 100%' : '100% Non-Destructive'}</span>
        <span className="font-mono-tabular text-[#FFB800]">GPU · Local</span>
      </div>
    </div>
  );
};
