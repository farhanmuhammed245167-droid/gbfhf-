import React, { useState } from 'react';
import {
  AlertCircle,
  Bookmark,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Info,
  Share2,
  ShieldCheck,
  Square,
  Volume2,
} from 'lucide-react';
import { AuthenticityTier, HadithRecord } from '../../services/hadithApi';

interface HadithCardProps {
  hadith: HadithRecord;
  isBookmarked: boolean;
  malayalamLookupStatus?: 'checking' | 'done';
  onToggleBookmark: () => void;
  onOpenMalayalamLibrary?: () => void;
}

function getGradeBadgeConfig(tier: AuthenticityTier) {
  switch (tier) {
    case 'sahih':
      return {
        icon: CheckCircle2,
        classes:
          'text-emerald-800 dark:text-emerald-300 bg-emerald-900/8 dark:bg-emerald-400/12 border-emerald-800/20 dark:border-emerald-400/25',
      };
    case 'hasan':
      return {
        icon: ShieldCheck,
        classes:
          'text-amber-800 dark:text-amber-300 bg-amber-900/8 dark:bg-amber-400/12 border-amber-800/20 dark:border-amber-400/25',
      };
    case 'daif':
      return {
        icon: AlertCircle,
        classes:
          'text-rose-800 dark:text-rose-300 bg-rose-900/8 dark:bg-rose-400/12 border-rose-800/20 dark:border-rose-400/25',
      };
    default:
      return {
        icon: Info,
        classes:
          'text-emerald-950/75 dark:text-emerald-200/75 bg-emerald-950/5 dark:bg-emerald-200/8 border-emerald-950/15 dark:border-emerald-200/15',
      };
  }
}

export const HadithCard: React.FC<HadithCardProps> = ({
  hadith,
  isBookmarked,
  malayalamLookupStatus,
  onToggleBookmark,
  onOpenMalayalamLibrary,
}) => {
  const [copied, setCopied] = useState(false);
  const [showExplanation, setShowExplanation] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const badge = getGradeBadgeConfig(hadith.gradeTier);
  const GradeIcon = badge.icon;
  const speechSupported =
    typeof window !== 'undefined' && 'speechSynthesis' in window;

  const handleShare = async () => {
    const parts = [
      hadith.arabicText,
      hadith.malayalamText ? `\nMalayalam: ${hadith.malayalamText}` : '',
      hadith.englishText ? `\nEnglish: ${hadith.englishText}` : '',
      `\n— ${hadith.sourceReference} | Grade: ${hadith.gradeLabel}`,
    ]
      .filter(Boolean)
      .join('\n');

    if (navigator.share) {
      try {
        await navigator.share({
          title: `${hadith.collectionName} #${hadith.hadithNumber}`,
          text: parts,
        });
        return;
      } catch {
        // Fallback to clipboard
      }
    }

    try {
      await navigator.clipboard.writeText(parts);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard unavailable
    }
  };

  const handleToggleSpeech = () => {
    if (!speechSupported) return;
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }

    window.speechSynthesis.cancel();
    const textToRead = hadith.arabicText || hadith.englishText;
    const utterance = new SpeechSynthesisUtterance(textToRead);
    utterance.lang = hadith.arabicText ? 'ar-SA' : 'en-US';
    utterance.rate = 0.92;
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  return (
    <article className="rounded-2xl border border-emerald-950/10 dark:border-emerald-200/12 bg-white dark:bg-[#0B1F17] p-5 sm:p-8 space-y-5">
      {/* Header Metadata Row */}
      <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-emerald-950/10 dark:border-emerald-200/10">
        <div className="space-y-1 min-w-0">
          <p className="text-xs font-semibold text-emerald-900 dark:text-[#E5C158] tabular-nums">
            {hadith.bookName} <span aria-hidden="true">·</span> Hadith #{hadith.hadithNumber}
          </p>
          <p className="font-malayalam text-xs text-emerald-900/70 dark:text-emerald-200/70">
            Chapter: {hadith.chapterTitle}
            {hadith.chapterTitleAr ? ` (${hadith.chapterTitleAr})` : ''}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Explicit Authenticity Grade Badge (Icon + Text, never color alone) */}
          <span
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg border text-xs font-semibold ${badge.classes}`}
          >
            <GradeIcon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{hadith.gradeLabel}</span>
          </span>

          {speechSupported && (hadith.arabicText || hadith.englishText) && (
            <button
              type="button"
              onClick={handleToggleSpeech}
              aria-label={isSpeaking ? 'Stop audio read-aloud' : 'Listen via device speech'}
              title={isSpeaking ? 'Stop Audio' : 'Device Speech Read-Aloud'}
              className={`w-9 h-9 inline-flex items-center justify-center rounded-lg border transition-colors ${
                isSpeaking
                  ? 'bg-emerald-800 text-white border-emerald-800 dark:bg-[#D4AF37] dark:text-[#04120C]'
                  : 'border-emerald-950/10 dark:border-emerald-200/15 text-emerald-900/70 dark:text-emerald-200/70 hover:bg-emerald-950/5 dark:hover:bg-white/5'
              }`}
            >
              {isSpeaking ? <Square className="w-3.5 h-3.5 fill-current" /> : <Volume2 className="w-4 h-4" />}
            </button>
          )}

          <button
            type="button"
            onClick={onToggleBookmark}
            aria-label={isBookmarked ? 'Remove Hadith bookmark' : 'Bookmark Hadith'}
            title={isBookmarked ? 'Remove Bookmark' : 'Bookmark Hadith'}
            className={`w-9 h-9 inline-flex items-center justify-center rounded-lg border transition-colors ${
              isBookmarked
                ? 'border-[#B48327]/40 bg-[#B48327]/12 text-[#9A6F1E] dark:border-[#D4AF37]/40 dark:bg-[#D4AF37]/15 dark:text-[#E5C158]'
                : 'border-emerald-950/10 dark:border-emerald-200/15 text-emerald-900/70 dark:text-emerald-200/70 hover:bg-emerald-950/5 dark:hover:bg-white/5'
            }`}
          >
            <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} />
          </button>

          <button
            type="button"
            onClick={handleShare}
            aria-label="Share or copy Hadith"
            title="Share Hadith"
            className="w-9 h-9 inline-flex items-center justify-center rounded-lg border border-emerald-950/10 dark:border-emerald-200/15 text-emerald-900/70 dark:text-emerald-200/70 hover:bg-emerald-950/5 dark:hover:bg-white/5 transition-colors"
          >
            {copied ? (
              <Check className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
            ) : (
              <Share2 className="w-4 h-4" />
            )}
          </button>
        </div>
      </div>

      {/* Original Arabic Text */}
      {hadith.arabicText && (
        <p
          dir="rtl"
          lang="ar"
          className="font-arabic text-right text-xl sm:text-2xl lg:text-[26px] leading-[2.25] text-emerald-950 dark:text-[#F6F9F7]"
        >
          {hadith.arabicText}
        </p>
      )}

      {/* Malayalam Translation (Verified from HadeethEnc) */}
      {hadith.malayalamText ? (
        <div className="rounded-xl bg-[#F4F9F6] dark:bg-[#0E261D] border border-emerald-900/10 dark:border-[#D4AF37]/20 p-4 sm:p-5">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-emerald-800 dark:text-[#E5C158] mb-1.5">
            Malayalam Meaning · മലയാളം അർത്ഥം
            {hadith.malayalamAttribution ? ` (${hadith.malayalamAttribution})` : ''}
          </p>
          <p className="font-malayalam text-sm sm:text-base leading-[1.85] text-emerald-950 dark:text-emerald-50">
            {hadith.malayalamText}
          </p>

          {hadith.malayalamExplanation && (
            <div className="mt-3 pt-3 border-t border-emerald-900/10 dark:border-emerald-200/10">
              <button
                type="button"
                onClick={() => setShowExplanation((v) => !v)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800 dark:text-[#E5C158]"
              >
                <span>{showExplanation ? 'Hide Commentary (വിവരണം)' : 'Read Commentary (വിവരണം)'}</span>
                {showExplanation ? (
                  <ChevronUp className="w-3.5 h-3.5" />
                ) : (
                  <ChevronDown className="w-3.5 h-3.5" />
                )}
              </button>
              {showExplanation && (
                <p className="font-malayalam mt-2 text-xs sm:text-sm leading-[1.85] text-emerald-950/85 dark:text-emerald-100/85">
                  {hadith.malayalamExplanation}
                </p>
              )}
            </div>
          )}
        </div>
      ) : malayalamLookupStatus === 'checking' ? (
        <div className="rounded-xl bg-[#F7FAF8] dark:bg-[#0D2119] border border-emerald-950/8 dark:border-emerald-200/10 px-4 py-3 text-xs text-emerald-900/70 dark:text-emerald-200/70">
          <span className="font-malayalam">
            ആധികാരിക മലയാളം അർത്ഥം പരിശോധിക്കുന്നു... (Checking verified Malayalam archive...)
          </span>
        </div>
      ) : (
        <div className="rounded-xl bg-[#F7FAF8] dark:bg-[#0D2119] border border-emerald-950/8 dark:border-emerald-200/10 px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs text-emerald-900/70 dark:text-emerald-200/70">
          <span className="font-malayalam">
            ഈ ഹദീസിന് ആധികാരിക മലയാളം പരിഭാഷ HadeethEnc ശേഖരത്തിൽ ലഭ്യമല്ല.
          </span>
          {onOpenMalayalamLibrary && (
            <button
              type="button"
              onClick={onOpenMalayalamLibrary}
              className="font-malayalam font-semibold text-emerald-800 dark:text-[#E5C158] hover:underline"
            >
              മലയാളം ഹദീസ് ലൈബ്രറി കാണുക →
            </button>
          )}
        </div>
      )}

      {/* English Translation */}
      {hadith.englishText && (
        <div className="space-y-1.5">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-emerald-900/55 dark:text-emerald-200/55">
            English Translation
          </p>
          <p className="text-sm sm:text-base leading-[1.8] text-emerald-950/90 dark:text-emerald-100/90">
            {hadith.englishText}
          </p>
        </div>
      )}

      {/* Scholar Grade Breakdown & Footer Metadata */}
      <div className="pt-4 border-t border-emerald-950/10 dark:border-emerald-200/10 space-y-2 text-xs text-emerald-900/70 dark:text-emerald-200/70">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <span>
            <strong className="text-emerald-950 dark:text-emerald-50">Narrator:</strong>{' '}
            {hadith.narrator}
          </span>
          <span aria-hidden="true">·</span>
          <span>
            <strong className="text-emerald-950 dark:text-emerald-50">Reference:</strong>{' '}
            {hadith.sourceReference}
          </span>
        </div>

        {hadith.gradeDetails.length > 1 && (
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <strong className="text-emerald-950 dark:text-emerald-50">Scholar Gradings:</strong>
            {hadith.gradeDetails.map((g, i) => (
              <span key={i}>
                {g.scholar}: {g.grade}
                {i < hadith.gradeDetails.length - 1 ? ' ·' : ''}
              </span>
            ))}
          </div>
        )}

        <p className="text-[11px] text-emerald-900/55 dark:text-emerald-200/55">
          Source Credit: {hadith.attributionCredits}
        </p>
      </div>
    </article>
  );
};
