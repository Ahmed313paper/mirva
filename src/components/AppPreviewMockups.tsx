import React, {useState} from 'react';
import {Pause, Play, SkipBack, SkipForward} from 'lucide-react';
import type {Locale} from '../config/i18n';
import {AhmedPaperIcon} from './AhmedPaperIcon';
import {DirhamIcon} from './DirhamIcon';
import {MadaIcon} from './MadaIcon';
import {MiqyasIcon} from './MiqyasIcon';
import {MuhawwilIcon} from './MuhawwilIcon';
import {NasagIcon} from './NasagIcon';
import {TayfIcon} from './TayfIcon';
import {ZimamIcon} from './ZimamIcon';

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

export const MiqyasMockup: React.FC<MockupProps> = ({locale}) => {
  const isRtl = locale === 'ar';

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none relative flex h-full min-h-[260px] w-full flex-col justify-between overflow-hidden rounded-xl border border-white/[0.08] bg-[#07090B] p-4 shadow-inner"
    >
      {/* Subtle Royal Purple Ambient Corner Glow */}
      <div
        className="absolute -top-10 end-4 h-44 w-44 rounded-full opacity-25 blur-3xl"
        style={{backgroundColor: '#7C3AED'}}
      />

      {/* Top Engineering Studio Toolbar */}
      <div
        dir="ltr"
        className="relative z-10 flex items-center justify-between border-b border-white/[0.07] pb-2.5"
      >
        <div className="flex items-center gap-2">
          <MiqyasIcon size="xs" />
          <span className="font-latin text-[11px] font-medium text-slate-300">
            Villa_Scale_1_100.mq
          </span>
        </div>
        <div className="font-mono-tabular flex items-center gap-2.5 text-[10px] text-slate-400">
          <span>A1 · 1:100</span>
          <span className="text-white/20">|</span>
          <span className="text-[#8B5CF6]">V1.2</span>
        </div>
      </div>

      {/* Scientific Matrix Rail + Architectural Scale & Stairs Solver */}
      <div className="relative z-10 my-3 grid flex-1 grid-cols-12 gap-3">
        {/* Pro Calculator & Matrix Panel */}
        <div className="col-span-5 hidden flex-col justify-between gap-2 border-e border-white/[0.06] pe-2.5 sm:flex">
          <div className="rounded border border-[#7C3AED]/55 bg-[#120D1F] p-2">
            <div className="font-mono-tabular text-[9px] text-[#A78BFA]">
              {isRtl ? 'حاسبة علمية' : 'mathjs · CAS'}
            </div>
            <div
              dir="ltr"
              className="font-mono-tabular mt-1 text-[11px] font-semibold text-white"
            >
              ∫(x² + 4)dx
            </div>
            <div
              dir="ltr"
              className="font-mono-tabular mt-0.5 text-right text-[10px] text-[#8B5CF6]"
            >
              = 21.333
            </div>
          </div>

          <div className="rounded border border-white/[0.06] bg-[#0D1013] p-2">
            <div className="font-mono-tabular text-[9px] text-slate-400">
              {isRtl ? 'المصفوفات 3×3' : 'Matrix 3×3'}
            </div>
            <div
              dir="ltr"
              className="font-mono-tabular mt-1 text-[10px] text-slate-300"
            >
              det[A] = 4.20
            </div>
          </div>
        </div>

        {/* Scale Engine & Stairs/Built-to-Void Canvas */}
        <div className="col-span-12 flex flex-col justify-between rounded-lg border border-white/[0.07] bg-[#0F1216] p-3.5 sm:col-span-7">
          <div className="flex items-center justify-between text-[10px]">
            <span className="font-medium text-slate-300">
              {isRtl ? 'حلّال الدرج والمقياس' : 'Scale & Stairs Solver'}
            </span>
            <span className="font-mono-tabular rounded bg-[#7C3AED]/20 px-1.5 py-0.5 text-[9px] font-semibold text-[#C4B5FD]">
              1:50 · A2
            </span>
          </div>

          {/* Stepped Architectural Staircase + 45° Geometry */}
          <div className="my-2.5 flex items-end justify-between gap-3 rounded border border-[#7C3AED]/25 bg-[#090B0E] px-3 py-2.5">
            <svg viewBox="0 0 88 42" className="h-10 w-24 shrink-0" fill="none">
              <path
                d="M6 36H22V28H38V20H54V12H70V4"
                stroke="#8B5CF6"
                strokeWidth="2.2"
                strokeLinecap="square"
              />
              <path
                d="M10 36L74 6"
                stroke="#7C3AED"
                strokeWidth="1.2"
                strokeDasharray="3 3"
              />
              <rect x="74" y="30" width="4" height="4" fill="#FFFFFF" opacity="0.8" />
              <rect x="80" y="33" width="3" height="3" fill="#8B5CF6" opacity="0.9" />
            </svg>

            <div className="font-mono-tabular text-end text-[9px] text-slate-300">
              <div dir="ltr">17 × 28 cm</div>
              <div className="text-[#A78BFA]">
                <span dir="ltr">31.3°</span> · 18 {isRtl ? 'درجة' : 'steps'}
              </div>
            </div>
          </div>

          {/* Built-to-Void Zoning Ratio Bar */}
          <div className="space-y-1">
            <div className="flex items-center justify-between text-[9px] text-slate-400">
              <span>{isRtl ? 'نسبة البناء والفراغ' : 'Built-to-Void Ratio'}</span>
              <span dir="ltr" className="font-mono-tabular text-[#C4B5FD]">
                62% / 38%
              </span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/[0.08]">
              <div className="h-full w-[62%] rounded-full bg-gradient-to-r from-[#7C3AED] to-[#8B5CF6]" />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Offline Status Strip */}
      <div className="relative z-10 flex items-center justify-between px-1 text-[10px] text-slate-500">
        <span>{isRtl ? 'محلي 100% · بدون إنترنت' : '100% Offline · Zero-Tracking'}</span>
        <span className="font-mono-tabular text-[#8B5CF6]">A0–A4 · Units</span>
      </div>
    </div>
  );
};

export const NasagMockup: React.FC<MockupProps> = ({locale}) => {
  const isRtl = locale === 'ar';

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none relative flex h-full min-h-[260px] w-full flex-col justify-between overflow-hidden rounded-xl border border-white/[0.08] bg-[#07090B] p-4 shadow-inner"
    >
      {/* Subtle Magenta Ambient Corner Glow */}
      <div
        className="absolute -top-10 end-4 h-44 w-44 rounded-full opacity-25 blur-3xl"
        style={{backgroundColor: '#EA288C'}}
      />

      {/* Top Bar */}
      <div
        dir="ltr"
        className="relative z-10 flex items-center justify-between border-b border-white/[0.07] pb-2.5"
      >
        <div className="flex items-center gap-2">
          <NasagIcon size="xs" />
          <span className="font-latin text-[11px] font-medium text-slate-300">
            Daily_Rhythm.nasag
          </span>
        </div>
        <div className="font-mono-tabular flex items-center gap-2 text-[10px] text-slate-400">
          <span className="text-[#F472B6]">25:00</span>
          <span className="rounded bg-[#EA288C]/20 px-1.5 py-0.5 text-[9px] font-semibold text-[#F9A8D4]">
            V1.0
          </span>
        </div>
      </div>

      {/* Center: Focus Timer Bar & 3 Clean Task Check-Rows */}
      <div className="relative z-10 my-3 flex flex-1 flex-col justify-between rounded-lg border border-white/[0.07] bg-[#0F1216] p-3.5">
        {/* Focus Timer Progress */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-[10px]">
            <span className="font-medium text-slate-300">
              {isRtl ? 'جلسة تركيز عميق' : 'Deep Focus Session'}
            </span>
            <span dir="ltr" className="font-mono-tabular text-[#F472B6]">
              18:40 / 25:00
            </span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/[0.08]">
            <div className="h-full w-[74%] rounded-full bg-gradient-to-r from-[#EA288C] to-[#F472B6]" />
          </div>
        </div>

        {/* 3 Clean Task Check-Rows */}
        <div className="mt-3 space-y-2">
          <div className="flex items-center justify-between rounded border border-[#EA288C]/35 bg-[#EA288C]/10 px-2.5 py-1.5 text-[10px]">
            <div className="flex items-center gap-2">
              <span className="flex h-3.5 w-3.5 items-center justify-center rounded bg-[#EA288C] text-[9px] font-bold text-white">
                ✓
              </span>
              <span className="text-slate-200">
                {isRtl ? 'مراجعة المحاضرة الصباحية' : 'Morning lecture review'}
              </span>
            </div>
            <span className="font-mono-tabular text-[9px] text-[#F9A8D4]">08:30</span>
          </div>

          <div className="flex items-center justify-between rounded border border-white/[0.07] bg-[#0B0E12] px-2.5 py-1.5 text-[10px]">
            <div className="flex items-center gap-2">
              <span className="h-3.5 w-3.5 rounded border border-[#EA288C]/70" />
              <span className="text-slate-300">
                {isRtl ? 'كتابة ملخص الفصل الثالث' : 'Draft chapter 3 notes'}
              </span>
            </div>
            <span className="font-mono-tabular text-[9px] text-slate-400">11:00</span>
          </div>

          <div className="flex items-center justify-between rounded border border-white/[0.06] bg-[#0B0E12] px-2.5 py-1.5 text-[10px] opacity-80">
            <div className="flex items-center gap-2">
              <span className="h-3.5 w-3.5 rounded border border-white/25" />
              <span className="text-slate-400">
                {isRtl ? 'تدوين العادات المسائية' : 'Evening habit check-in'}
              </span>
            </div>
            <span className="font-mono-tabular text-[9px] text-slate-500">20:00</span>
          </div>
        </div>
      </div>

      {/* Bottom Strip */}
      <div className="relative z-10 flex items-center justify-between px-1 text-[10px] text-slate-500">
        <span>{isRtl ? 'محلي • بدون إنترنت' : 'Local • Offline'}</span>
        <span className="font-mono-tabular text-[#F472B6]">Focus • Flow</span>
      </div>
    </div>
  );
};

export const MuhawwilMockup: React.FC<MockupProps> = ({locale}) => {
  const isRtl = locale === 'ar';

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none relative flex h-full min-h-[260px] w-full flex-col justify-between overflow-hidden rounded-xl border border-white/[0.08] bg-[#07090B] p-4 shadow-inner"
    >
      {/* Subtle Titanium Silver Ambient Corner Glow */}
      <div
        className="absolute -top-10 end-4 h-44 w-44 rounded-full opacity-25 blur-3xl"
        style={{backgroundColor: '#5B6472'}}
      />

      {/* Top Bar */}
      <div
        dir="ltr"
        className="relative z-10 flex items-center justify-between border-b border-white/[0.07] pb-2.5"
      >
        <div className="flex items-center gap-2">
          <MuhawwilIcon size="xs" />
          <span className="font-latin text-[11px] font-medium text-slate-300">
            Batch_Convert.zip
          </span>
        </div>
        <div className="font-mono-tabular flex items-center gap-2 text-[10px] text-slate-300">
          <span className="rounded bg-[#5B6472]/30 px-1.5 py-0.5 text-[9px] font-semibold text-slate-200">
            -78%
          </span>
          <span className="rounded border border-white/[0.1] bg-white/[0.05] px-1.5 py-0.5 text-[9px] text-[#94A3B8]">
            V1.0
          </span>
        </div>
      </div>

      {/* Center: Format Conversion Schematic & Compression Bar */}
      <div className="relative z-10 my-3 flex flex-1 flex-col justify-between rounded-lg border border-white/[0.07] bg-[#0F1216] p-3.5">
        <div
          dir="ltr"
          className="flex items-center justify-between gap-2 rounded-lg border border-[#5B6472]/40 bg-[#090B0E] px-3 py-3"
        >
          <div className="flex flex-col items-center rounded border border-white/[0.1] bg-[#14181E] px-3 py-2">
            <span className="font-mono-tabular text-xs font-bold text-slate-200">PNG</span>
            <span className="font-mono-tabular text-[9px] text-slate-400">4.8 MB</span>
          </div>

          <div className="flex flex-col items-center gap-1">
            <span className="font-mono-tabular text-sm font-bold text-[#94A3B8]">➔</span>
            <span className="font-mono-tabular text-[9px] text-[#94A3B8]">WEBP · 92%</span>
          </div>

          <div className="flex flex-col items-center rounded border border-[#94A3B8]/45 bg-[#5B6472]/25 px-3 py-2">
            <span className="font-mono-tabular text-xs font-bold text-white">WEBP</span>
            <span className="font-mono-tabular text-[9px] text-slate-300">1.05 MB</span>
          </div>
        </div>

        {/* Mini Format Pills */}
        <div className="my-2.5 flex items-center justify-between gap-1.5 text-[9px] text-slate-400">
          <span className="rounded border border-white/[0.08] bg-white/[0.03] px-2 py-1 font-mono-tabular">
            ICO
          </span>
          <span className="rounded border border-white/[0.08] bg-white/[0.03] px-2 py-1 font-mono-tabular">
            PDF Merge
          </span>
          <span className="rounded border border-white/[0.08] bg-white/[0.03] px-2 py-1 font-mono-tabular">
            MP3 / WAV
          </span>
        </div>

        {/* Compression Ratio Bar */}
        <div className="space-y-1">
          <div className="flex items-center justify-between text-[9px] text-slate-400">
            <span>{isRtl ? 'نسبة الضغط الفوري' : 'Instant Compression'}</span>
            <span dir="ltr" className="font-mono-tabular text-[#94A3B8]">
              78% saved
            </span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/[0.08]">
            <div className="h-full w-[78%] rounded-full bg-gradient-to-r from-[#5B6472] to-[#94A3B8]" />
          </div>
        </div>
      </div>

      {/* Bottom Strip */}
      <div className="relative z-10 flex items-center justify-between px-1 text-[10px] text-slate-500">
        <span>{isRtl ? 'محلي • 0 بايت مرفوع' : 'Local • 0 Bytes Uploaded'}</span>
        <span className="font-mono-tabular text-[#94A3B8]">Client-Side Engine</span>
      </div>
    </div>
  );
};

export const DirhamMockup: React.FC<MockupProps> = ({locale}) => {
  const isRtl = locale === 'ar';

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none relative flex h-full min-h-[260px] w-full flex-col justify-between overflow-hidden rounded-xl border border-white/[0.08] bg-[#07090B] p-4 shadow-inner"
    >
      {/* Subtle Warm Espresso/Amber Ambient Corner Glow */}
      <div
        className="absolute -top-10 end-4 h-44 w-44 rounded-full opacity-30 blur-3xl"
        style={{backgroundColor: '#B45309'}}
      />

      {/* Top Bar */}
      <div
        dir="ltr"
        className="relative z-10 flex items-center justify-between border-b border-white/[0.07] pb-2.5"
      >
        <div className="flex items-center gap-2">
          <DirhamIcon size="xs" />
          <span className="font-latin text-[11px] font-medium text-slate-300">
            Monthly_Budget.db
          </span>
        </div>
        <div className="font-mono-tabular flex items-center gap-2 text-[10px]">
          <span className="rounded border border-[#B45309]/45 bg-[#52270A]/60 px-1.5 py-0.5 text-[9px] font-semibold text-[#FBBF24]">
            {isRtl ? 'آمن' : 'Safe'}
          </span>
          <span className="rounded bg-white/[0.06] px-1.5 py-0.5 text-[9px] text-slate-300">
            V1.0
          </span>
        </div>
      </div>

      {/* Center: Safe Daily Allowance Gauge & 3 Mini Metric Pills */}
      <div className="relative z-10 my-3 flex flex-1 flex-col justify-between rounded-lg border border-white/[0.07] bg-[#0F1216] p-3.5">
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-[10px]">
            <span className="font-medium text-slate-300">
              {isRtl ? 'الحد اليومي الآمن' : 'Safe Daily Allowance'}
            </span>
            <span dir="ltr" className="font-mono-tabular font-semibold text-[#F59E0B]">
              145 / 200
            </span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-white/[0.08]">
            <div className="h-full w-[72%] rounded-full bg-gradient-to-r from-[#7C3F18] via-[#B45309] to-[#F59E0B]" />
          </div>
        </div>

        {/* Three Mini Metric Pills */}
        <div className="mt-3 grid grid-cols-3 gap-2">
          <div className="rounded border border-[#85441A]/45 bg-[#52270A]/35 p-2 text-center">
            <div className="text-[9px] text-amber-200/80">
              {isRtl ? 'اليوم' : 'Today'}
            </div>
            <div dir="ltr" className="font-mono-tabular mt-0.5 text-[11px] font-bold text-white">
              55.0
            </div>
          </div>
          <div className="rounded border border-white/[0.08] bg-[#0A0D10] p-2 text-center">
            <div className="text-[9px] text-slate-400">
              {isRtl ? 'مخزوني' : 'Savings'}
            </div>
            <div dir="ltr" className="font-mono-tabular mt-0.5 text-[11px] font-bold text-[#F59E0B]">
              2,400
            </div>
          </div>
          <div className="rounded border border-white/[0.08] bg-[#0A0D10] p-2 text-center">
            <div className="text-[9px] text-slate-400">
              {isRtl ? 'ديوني' : 'Debts'}
            </div>
            <div dir="ltr" className="font-mono-tabular mt-0.5 text-[11px] font-bold text-slate-200">
              0.00
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Strip */}
      <div className="relative z-10 flex items-center justify-between px-1 text-[10px] text-slate-500">
        <span>{isRtl ? 'IndexedDB • محلي بالكامل' : 'IndexedDB • 100% Local'}</span>
        <span className="font-mono-tabular text-[#D97706]">Zero Cloud</span>
      </div>
    </div>
  );
};

interface ZimamTaskRow {
  id: string;
  labelAr: string;
  labelEn: string;
  priority: 'high' | 'med' | 'low';
  initialDone: boolean;
}

const ZIMAM_INITIAL_TASKS: ZimamTaskRow[] = [
  {
    id: 'z1',
    labelAr: 'مراجعة أولويات الصباح',
    labelEn: 'Morning priority review',
    priority: 'high',
    initialDone: true,
  },
  {
    id: 'z2',
    labelAr: 'جلسة العمل العميق 45 دقيقة',
    labelEn: 'Deep work sprint · 45m',
    priority: 'high',
    initialDone: true,
  },
  {
    id: 'z3',
    labelAr: 'تحديث سجل العادات اليومية',
    labelEn: 'Daily habit streak check-in',
    priority: 'med',
    initialDone: true,
  },
  {
    id: 'z4',
    labelAr: 'إغلاق جدول المساء',
    labelEn: 'Evening schedule wrap-up',
    priority: 'low',
    initialDone: false,
  },
];

export const ZimamMockup: React.FC<MockupProps> = ({locale}) => {
  const isRtl = locale === 'ar';
  const [doneMap, setDoneMap] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(ZIMAM_INITIAL_TASKS.map((t) => [t.id, t.initialDone]))
  );

  const completedCount = ZIMAM_INITIAL_TASKS.filter((t) => doneMap[t.id]).length;
  const pct = Math.round((completedCount / ZIMAM_INITIAL_TASKS.length) * 100);

  const toggleTask = (id: string) => {
    setDoneMap((prev) => ({...prev, [id]: !prev[id]}));
  };

  return (
    <div className="select-none relative flex h-full min-h-[260px] w-full flex-col justify-between overflow-hidden rounded-xl border border-white/[0.08] bg-[#07090B] p-4 shadow-inner">
      {/* Subtle Vibrant Orange Ambient Corner Glow */}
      <div
        className="pointer-events-none absolute -top-10 end-4 h-44 w-44 rounded-full opacity-25 blur-3xl"
        style={{backgroundColor: '#EB530A'}}
      />

      {/* Top Bar */}
      <div
        dir="ltr"
        className="relative z-10 flex items-center justify-between gap-2 border-b border-white/[0.07] pb-2.5"
      >
        <div className="flex min-w-0 items-center gap-2">
          <ZimamIcon size="xs" />
          <span className="truncate font-latin text-[11px] font-medium text-slate-300">
            {isRtl ? 'مهام_اليوم.zimam' : 'Daily_Focus.zimam'}
          </span>
        </div>
        <div className="font-mono-tabular flex shrink-0 items-center gap-2 text-[10px]">
          <span data-testid="zimam-preview-status" className="text-[#FB923C]">
            {completedCount} / 4 • {pct}%
          </span>
          <span className="rounded bg-[#EB530A] px-1.5 py-0.5 text-[9px] font-semibold text-white">
            V1.0
          </span>
        </div>
      </div>

      {/* Center: Interactive Checklist Rows & Orange Progress Indicator */}
      <div className="relative z-10 my-3 flex flex-1 flex-col justify-between rounded-lg border border-white/[0.07] bg-[#0F1216] p-3.5">
        <div className="space-y-1.5">
          {ZIMAM_INITIAL_TASKS.map((task) => {
            const checked = Boolean(doneMap[task.id]);
            const barWidth =
              task.priority === 'high'
                ? 'w-8 bg-[#EB530A]'
                : task.priority === 'med'
                  ? 'w-5 bg-[#FB923C]/80'
                  : 'w-3 bg-slate-500/60';
            return (
              <button
                key={task.id}
                type="button"
                onClick={() => toggleTask(task.id)}
                aria-pressed={checked}
                aria-label={isRtl ? task.labelAr : task.labelEn}
                className={`flex w-full items-center justify-between gap-2 rounded border px-2.5 py-1.5 text-start text-[10px] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#EB530A] ${
                  checked
                    ? 'border-[#EB530A]/35 bg-[#EB530A]/12 text-slate-200'
                    : 'border-white/[0.07] bg-[#0B0E12] text-slate-400 hover:border-[#EB530A]/40'
                }`}
              >
                <span className="flex min-w-0 items-center gap-2">
                  <span
                    className={`flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded text-[9px] font-bold transition-colors ${
                      checked
                        ? 'bg-[#EB530A] text-white'
                        : 'border border-[#EB530A]/65 bg-transparent text-transparent'
                    }`}
                  >
                    ✓
                  </span>
                  <span className={`truncate ${checked ? 'line-through decoration-[#EB530A]/70 opacity-85' : ''}`}>
                    {isRtl ? task.labelAr : task.labelEn}
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  className={`h-1.5 shrink-0 rounded-full ${barWidth}`}
                />
              </button>
            );
          })}
        </div>

        {/* Orange Progress Indicator */}
        <div className="mt-3 space-y-1">
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/[0.08]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#EB530A] to-[#FB923C] transition-[width] duration-300 ease-out"
              style={{width: `${pct}%`}}
            />
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="relative z-10 flex items-center justify-between px-1 text-[10px] text-slate-500">
        <span>{isRtl ? 'محلي 100% • بدون إنترنت' : '100% Local • Offline'}</span>
        <span className="font-medium text-[#FB923C]">
          {isRtl ? 'تنظيم ذكي' : 'Zero Tracking'}
        </span>
      </div>
    </div>
  );
};

const MADA_EQ_BARS = [
  {cls: 'mivra-eq-1', height: 'h-3'},
  {cls: 'mivra-eq-2', height: 'h-6'},
  {cls: 'mivra-eq-3', height: 'h-4'},
  {cls: 'mivra-eq-1', height: 'h-7'},
  {cls: 'mivra-eq-2', height: 'h-5'},
  {cls: 'mivra-eq-3', height: 'h-8'},
  {cls: 'mivra-eq-1', height: 'h-4'},
  {cls: 'mivra-eq-2', height: 'h-6'},
  {cls: 'mivra-eq-3', height: 'h-3.5'},
  {cls: 'mivra-eq-1', height: 'h-7'},
  {cls: 'mivra-eq-2', height: 'h-5'},
  {cls: 'mivra-eq-3', height: 'h-4'},
];

export const MadaMockup: React.FC<MockupProps> = ({locale}) => {
  const isRtl = locale === 'ar';
  const [isPlaying, setIsPlaying] = useState(true);

  return (
    <div className="select-none relative flex h-full min-h-[260px] w-full flex-col justify-between overflow-hidden rounded-xl border border-white/[0.08] bg-[#07090B] p-4 shadow-inner">
      {/* Subtle Emerald Ambient Corner Glow */}
      <div
        className="pointer-events-none absolute -top-10 end-4 h-44 w-44 rounded-full opacity-25 blur-3xl"
        style={{backgroundColor: '#048A55'}}
      />

      {/* Top Bar */}
      <div
        dir="ltr"
        className="relative z-10 flex items-center justify-between gap-2 border-b border-white/[0.07] pb-2.5"
      >
        <div className="flex min-w-0 items-center gap-2">
          <MadaIcon size="xs" />
          <span className="truncate font-latin text-[11px] font-medium text-slate-300">
            {isRtl ? 'مكتبة_الوسائط.mada' : 'Media_Library.mada'}
          </span>
        </div>
        <div className="font-mono-tabular flex shrink-0 items-center gap-2 text-[10px]">
          <span className="text-[#6EE7B7]">1080p • 60fps</span>
          <span className="rounded bg-[#048A55] px-1.5 py-0.5 text-[9px] font-semibold text-white">
            V1.0
          </span>
        </div>
      </div>

      {/* Center: Mini Media Player with Equalizer Bars & Play/Pause Controls */}
      <div className="relative z-10 my-3 flex flex-1 flex-col justify-between rounded-lg border border-white/[0.07] bg-[#0F1216] p-3.5">
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="truncate text-[11px] font-semibold text-slate-200">
              {isRtl ? 'قائمة الصوتيات الهادئة' : 'Calm Ambient Sessions'}
            </div>
            <div className="mt-0.5 font-mono-tabular text-[9px] text-[#6EE7B7]">
              {isPlaying
                ? isRtl
                  ? 'قيد التشغيل · مجلد محلي'
                  : 'Playing · Local Folder'
                : isRtl
                  ? 'متوقف مؤقتاً · جاهز'
                  : 'Paused · Ready'}
            </div>
          </div>

          <div dir="ltr" className="flex shrink-0 items-center gap-1.5">
            <span
              aria-hidden="true"
              className="inline-flex h-6 w-6 items-center justify-center rounded-md border border-white/[0.08] bg-white/[0.03] text-slate-400"
            >
              <SkipBack className="h-3 w-3" />
            </span>
            <button
              type="button"
              data-testid="mada-preview-play-toggle"
              onClick={() => setIsPlaying((prev) => !prev)}
              aria-pressed={isPlaying}
              aria-label={isPlaying ? (isRtl ? 'إيقاف مؤقت' : 'Pause preview') : (isRtl ? 'تشغيل' : 'Play preview')}
              className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#048A55] text-white shadow-[0_0_12px_rgba(4,138,85,0.45)] transition-colors hover:bg-[#059669] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6EE7B7]"
            >
              {isPlaying ? (
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Play className="h-3.5 w-3.5 translate-x-[0.5px]" aria-hidden="true" />
              )}
            </button>
            <span
              aria-hidden="true"
              className="inline-flex h-6 w-6 items-center justify-center rounded-md border border-white/[0.08] bg-white/[0.03] text-slate-400"
            >
              <SkipForward className="h-3 w-3" />
            </span>
          </div>
        </div>

        {/* Equalizer / Waveform Bars */}
        <div
          aria-hidden="true"
          className="my-3 flex h-12 items-end justify-center gap-1.5 rounded-md border border-[#048A55]/25 bg-[#090C0E] px-3 py-2"
        >
          {MADA_EQ_BARS.map((bar, idx) => (
            <span
              key={idx}
              className={`w-1.5 origin-bottom rounded-full bg-gradient-to-t from-[#048A55] via-[#10B981] to-[#6EE7B7] ${bar.height} ${
                isPlaying ? bar.cls : 'scale-y-50 opacity-55 transition-transform duration-200'
              }`}
            />
          ))}
        </div>

        {/* Emerald Playback Progress Bar */}
        <div className="space-y-1">
          <div dir="ltr" className="flex items-center justify-between font-mono-tabular text-[9px] text-slate-400">
            <span className="text-[#6EE7B7]">02:14</span>
            <span>04:48</span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/[0.08]">
            <div className="h-full w-[48%] rounded-full bg-gradient-to-r from-[#048A55] to-[#6EE7B7]" />
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="relative z-10 flex items-center justify-between px-1 text-[10px] text-slate-500">
        <span>{isRtl ? 'محلي 100% • بدون إنترنت' : '100% Local • Offline'}</span>
        <span className="font-medium text-[#6EE7B7]">
          {isRtl ? 'بدون إعلانات' : 'Zero Ads'}
        </span>
      </div>
    </div>
  );
};

