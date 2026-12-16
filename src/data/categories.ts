import { CategoryCode, CategoryInfo } from '../types';

export const CATEGORIES: CategoryInfo[] = [
  {
    code: 'MED',
    label: 'Penyakit Dalam & Metabolik',
    shortLabel: 'Penyakit Dalam',
    fullChip: 'Penyakit Dalam & Metabolik [MED]',
    gradient: 'from-[#0d5f54] via-[#137c6d] to-[#1e9b85]',
    accentBadge: 'bg-emerald-200/20 text-emerald-50 border-emerald-200/35',
    ringColor: 'ring-teal-500/30',
    surfaceTint: 'bg-teal-50 text-teal-800 border-teal-200/70',
  },
  {
    code: 'GIZ',
    label: 'Gizi & Diet Klinis',
    shortLabel: 'Gizi & Diet',
    fullChip: 'Gizi & Diet Klinis [GIZ]',
    gradient: 'from-[#1a624b] via-[#267f61] to-[#3fa17b]',
    accentBadge: 'bg-lime-200/20 text-emerald-50 border-emerald-200/35',
    ringColor: 'ring-emerald-500/30',
    surfaceTint: 'bg-emerald-50 text-emerald-800 border-emerald-200/70',
  },
  {
    code: 'KIA',
    label: 'Kesehatan Ibu, Anak & Reproduksi',
    shortLabel: 'Ibu & Anak',
    fullChip: 'Kesehatan Ibu, Anak & Reproduksi [KIA]',
    gradient: 'from-[#16605c] via-[#227d77] to-[#3ba097]',
    accentBadge: 'bg-teal-100/20 text-teal-50 border-teal-100/35',
    ringColor: 'ring-teal-500/30',
    surfaceTint: 'bg-teal-50/90 text-teal-900 border-teal-200/70',
  },
  {
    code: 'PSI',
    label: 'Kesehatan Mental & Saraf',
    shortLabel: 'Mental & Saraf',
    fullChip: 'Kesehatan Mental & Saraf [PSI]',
    gradient: 'from-[#285c55] via-[#38756c] to-[#56988d]',
    accentBadge: 'bg-sage-100/20 text-emerald-50 border-emerald-100/35',
    ringColor: 'ring-emerald-600/25',
    surfaceTint: 'bg-[#edf5f2] text-[#234d46] border-[#c5dcd4]',
  },
  {
    code: 'KLINIK',
    label: 'Kulit, Mata, Gigi & Ortopedi',
    shortLabel: 'Klinik Khusus',
    fullChip: 'Kulit, Mata, Gigi & Ortopedi [KLINIK]',
    gradient: 'from-[#1f6956] via-[#2f866f] to-[#4aa68d]',
    accentBadge: 'bg-emerald-100/20 text-emerald-50 border-emerald-100/35',
    ringColor: 'ring-teal-500/30',
    surfaceTint: 'bg-emerald-50/80 text-emerald-900 border-emerald-200/70',
  },
  {
    code: 'P3K',
    label: 'Kegawatdaruratan & P3K',
    shortLabel: 'Darurat & P3K',
    fullChip: 'Kegawatdaruratan & P3K [P3K]',
    gradient: 'from-[#13524d] via-[#1c6d66] to-[#2e8f83]',
    accentBadge: 'bg-amber-200/25 text-amber-50 border-amber-200/45',
    ringColor: 'ring-teal-600/35',
    surfaceTint: 'bg-teal-50 text-teal-900 border-amber-300/60',
  },
  {
    code: 'WHO',
    label: 'Standar Global WHO',
    shortLabel: 'Standar WHO',
    fullChip: 'Standar Global WHO [WHO]',
    gradient: 'from-[#0e5761] via-[#15727e] to-[#2594a0]',
    accentBadge: 'bg-cyan-100/20 text-cyan-50 border-cyan-100/35',
    ringColor: 'ring-cyan-600/30',
    surfaceTint: 'bg-cyan-50/75 text-teal-900 border-cyan-200/70',
  },
  {
    code: 'INF',
    label: 'Informatika Kesehatan & HL7 FHIR',
    shortLabel: 'HL7 FHIR & IT',
    fullChip: 'Informatika Kesehatan & HL7 FHIR [INF]',
    gradient: 'from-[#0c4a49] via-[#126664] to-[#1d8984]',
    accentBadge: 'bg-teal-200/20 text-teal-50 border-teal-200/40',
    ringColor: 'ring-teal-600/35',
    surfaceTint: 'bg-[#e9f5f4] text-[#0f4b49] border-[#bddbd9]',
  },
];

export const CATEGORY_MAP: Record<CategoryCode, CategoryInfo> = CATEGORIES.reduce(
  (acc, item) => {
    acc[item.code] = item;
    return acc;
  },
  {} as Record<CategoryCode, CategoryInfo>
);

export function getNextCodeForCategory(
  category: CategoryCode,
  existingCodes: string[]
): string {
  const regex = new RegExp(`^${category}-(\\d+)$`);
  let maxNum = 0;
  for (const code of existingCodes) {
    const match = code.trim().toUpperCase().match(regex);
    if (match) {
      const n = parseInt(match[1], 10);
      if (n > maxNum) maxNum = n;
    }
  }
  return `${category}-${String(maxNum + 1).padStart(2, '0')}`;
}
