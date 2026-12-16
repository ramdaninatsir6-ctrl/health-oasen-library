import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus, Save, Trash2, X } from 'lucide-react';
import {
  CategoryCode,
  ClassificationItem,
  Flashcard,
  ReferenceItem,
} from '../types';
import { CATEGORIES, getNextCodeForCategory } from '../data/categories';

interface FlashcardEditorModalProps {
  isOpen: boolean;
  initialCard: Flashcard | null;
  existingCodes: string[];
  onClose: () => void;
  onSave: (card: Flashcard) => void;
}

const emptyClassification = (): ClassificationItem => ({ label: '', range: '', note: '' });
const emptyReference = (): ReferenceItem => ({
  authors: '',
  year: '2024',
  title: '',
  source: '',
  doiOrUrl: '',
  url: 'https://',
});

export const FlashcardEditorModal: React.FC<FlashcardEditorModalProps> = ({
  isOpen,
  initialCard,
  existingCodes,
  onClose,
  onSave,
}) => {
  const [category, setCategory] = useState<CategoryCode>('MED');
  const [code, setCode] = useState('');
  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [summary, setSummary] = useState('');
  const [definition, setDefinition] = useState('');
  const [classifications, setClassifications] = useState<ClassificationItem[]>([emptyClassification()]);
  const [causesText, setCausesText] = useState('');
  const [causalFlowText, setCausalFlowText] = useState('');
  const [preventionText, setPreventionText] = useState('');
  const [treatmentText, setTreatmentText] = useState('');
  const [doctorNote, setDoctorNote] = useState('');
  const [references, setReferences] = useState<ReferenceItem[]>([emptyReference()]);
  const [contributorName, setContributorName] = useState('');
  const [imageUrl, setImageUrl] = useState<string | undefined>(undefined);

  useEffect(() => {
    if (!isOpen) return;
    if (initialCard) {
      setCategory(initialCard.category);
      setCode(initialCard.code);
      setTitle(initialCard.title);
      setSubtitle(initialCard.subtitle);
      setSummary(initialCard.summary);
      setDefinition(initialCard.definition);
      setClassifications(
        initialCard.classifications.length > 0
          ? initialCard.classifications.map((c) => ({ ...c }))
          : [emptyClassification()]
      );
      setCausesText(initialCard.causes.join('\n'));
      setCausalFlowText(initialCard.causalFlow.join('\n'));
      setPreventionText(initialCard.prevention.join('\n'));
      setTreatmentText(initialCard.treatment.join('\n'));
      setDoctorNote(initialCard.doctorNote);
      setReferences(
        initialCard.references.length > 0
          ? initialCard.references.map((r) => ({ ...r }))
          : [emptyReference()]
      );
      setContributorName(initialCard.contributorName ?? '');
      setImageUrl(initialCard.imageUrl);
    } else {
      const defCat: CategoryCode = 'MED';
      setCategory(defCat);
      setCode(getNextCodeForCategory(defCat, existingCodes));
      setTitle('');
      setSubtitle('');
      setSummary('');
      setDefinition('');
      setClassifications([emptyClassification()]);
      setCausesText('');
      setCausalFlowText('');
      setPreventionText('');
      setTreatmentText('');
      setDoctorNote(
        'Informasi ini bersifat edukatif. Konsultasikan dengan dokter atau tenaga kesehatan profesional untuk diagnosis dan pengobatan sesuai kondisi pribadi.'
      );
      setReferences([emptyReference()]);
      setContributorName('');
      setImageUrl(undefined);
    }
  }, [isOpen, initialCard, existingCodes]);

  const handleCategoryChange = (newCat: CategoryCode) => {
    setCategory(newCat);
    if (!initialCard) {
      setCode(getNextCodeForCategory(newCat, existingCodes));
    }
  };

  const handleImageFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !file.type.startsWith('image/') || file.size > 2 * 1024 * 1024) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') setImageUrl(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const splitLines = (text: string) =>
    text
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !code.trim() || !definition.trim()) return;

    const cleanClassifications = classifications.filter(
      (c) => c.label.trim() || c.range.trim()
    );
    const cleanRefs = references
      .filter((r) => r.title.trim() || r.authors.trim())
      .map((r) => ({
        authors: r.authors.trim() || 'Instansi Kesehatan Resmi',
        year: r.year.trim() || '2024',
        title: r.title.trim() || title.trim(),
        source: r.source.trim() || 'Jurnal / Pedoman Resmi',
        doiOrUrl: r.doiOrUrl.trim() || 'who.int',
        url: r.url.trim().startsWith('http') ? r.url.trim() : 'https://www.who.int/',
      }));

    const nowYm = new Date().toISOString().slice(0, 7);

    const saved: Flashcard = {
      id: initialCard?.id ?? `card-${Date.now()}`,
      code: code.trim().toUpperCase(),
      category,
      title: title.trim(),
      subtitle: subtitle.trim() || `Ringkasan materi ${category}`,
      summary: summary.trim() || definition.trim().slice(0, 160),
      definition: definition.trim(),
      classifications: cleanClassifications,
      causes: splitLines(causesText),
      causalFlow: splitLines(causalFlowText),
      prevention: splitLines(preventionText),
      treatment: splitLines(treatmentText),
      doctorNote:
        doctorNote.trim() ||
        'Konsultasikan dengan dokter atau tenaga kesehatan profesional untuk penilaian medis personal.',
      references:
        cleanRefs.length > 0
          ? cleanRefs
          : [
              {
                authors: 'World Health Organization (WHO)',
                year: '2024',
                title: `Pedoman & Informasi Resmi: ${title.trim()}`,
                source: 'WHO',
                doiOrUrl: 'who.int',
                url: 'https://www.who.int/',
              },
            ],
      contributorName: contributorName.trim() || undefined,
      imageUrl,
      updatedAt: nowYm,
      isCustom: initialCard ? initialCard.isCustom : true,
    };

    onSave(saved);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-[#06221e]/50 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl max-h-[90vh] rounded-[28px] overflow-hidden glass-panel-strong flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-[#0e6257] via-[#157f6f] to-[#219b85] px-6 py-4 text-white flex items-center justify-between gap-3 shrink-0">
              <div>
                <h2 className="text-[17px] font-extrabold">
                  {initialCard ? `Edit Kartu [${initialCard.code}]` : 'Tambah Kartu Flashcard Baru'}
                </h2>
                <p className="text-[11.5px] text-emerald-100/90">
                  Lengkapi seluruh 5 bagian standar Pustaka Health OASEN
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="p-1.5 rounded-xl bg-white/14 hover:bg-white/25 transition cursor-pointer"
                aria-label="Tutup editor"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body scrollable */}
            <form
              id="flashcard-editor-form"
              onSubmit={handleSubmit}
              className="oasen-scroll flex-1 overflow-y-auto p-5 sm:p-6 bg-white/95 space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                <div>
                  <label className="block text-[11.5px] font-bold text-[#114a41] mb-1">
                    Kategori *
                  </label>
                  <select
                    value={category}
                    onChange={(e) => handleCategoryChange(e.target.value as CategoryCode)}
                    className="w-full px-3 py-2.5 rounded-xl border border-teal-800/18 bg-white text-[13px] focus:outline-none focus:border-teal-600"
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c.code} value={c.code}>
                        {c.fullChip}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[11.5px] font-bold text-[#114a41] mb-1">
                    Kode Kartu *
                  </label>
                  <input
                    type="text"
                    required
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    placeholder="MED-05"
                    className="w-full px-3 py-2.5 rounded-xl border border-teal-800/18 font-mono text-[13px] uppercase focus:outline-none focus:border-teal-600"
                  />
                </div>
                <div>
                  <label className="block text-[11.5px] font-bold text-[#114a41] mb-1">
                    Nama Kontributor (Opsional)
                  </label>
                  <input
                    type="text"
                    value={contributorName}
                    onChange={(e) => setContributorName(e.target.value)}
                    placeholder="Kosongkan jika tim redaksi"
                    className="w-full px-3 py-2.5 rounded-xl border border-teal-800/18 text-[13px] focus:outline-none focus:border-teal-600"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-[11.5px] font-bold text-[#114a41] mb-1">
                    Judul Materi *
                  </label>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Judul lengkap kartu..."
                    className="w-full px-3 py-2.5 rounded-xl border border-teal-800/18 text-[13.5px] focus:outline-none focus:border-teal-600"
                  />
                </div>
                <div>
                  <label className="block text-[11.5px] font-bold text-[#114a41] mb-1">
                    Subjudul Singkat
                  </label>
                  <input
                    type="text"
                    value={subtitle}
                    onChange={(e) => setSubtitle(e.target.value)}
                    placeholder="Subjudul penjelas..."
                    className="w-full px-3 py-2.5 rounded-xl border border-teal-800/18 text-[13.5px] focus:outline-none focus:border-teal-600"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11.5px] font-bold text-[#114a41] mb-1">
                  Ringkasan Kartu (tampil di daftar Pustaka)
                </label>
                <textarea
                  rows={2}
                  value={summary}
                  onChange={(e) => setSummary(e.target.value)}
                  placeholder="1–2 kalimat padat..."
                  className="w-full px-3 py-2 rounded-xl border border-teal-800/18 text-[13px] focus:outline-none focus:border-teal-600"
                />
              </div>

              {/* A. Pengertian & Klasifikasi */}
              <div className="rounded-2xl bg-[#f3faf7] border border-teal-800/12 p-4 space-y-3">
                <h3 className="text-[13px] font-extrabold text-teal-900">
                  A. Pengertian &amp; Klasifikasi *
                </h3>
                <textarea
                  rows={3}
                  required
                  value={definition}
                  onChange={(e) => setDefinition(e.target.value)}
                  placeholder="Pengertian mendalam & konteks klinis/ilmiah..."
                  className="w-full px-3 py-2 rounded-xl border border-teal-800/18 bg-white text-[13px] focus:outline-none focus:border-teal-600"
                />

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[11.5px] font-bold text-[#1e574c]">
                      Batas Angka / Stadium / Klasifikasi
                    </span>
                    <button
                      type="button"
                      onClick={() => setClassifications((prev) => [...prev, emptyClassification()])}
                      className="inline-flex items-center gap-1 text-[11.5px] font-bold text-teal-700 hover:text-teal-900 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" /> Tambah Baris
                    </button>
                  </div>
                  {classifications.map((item, idx) => (
                    <div key={idx} className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center">
                      <input
                        type="text"
                        placeholder="Label (mis. Normal)"
                        value={item.label}
                        onChange={(e) =>
                          setClassifications((prev) =>
                            prev.map((c, i) => (i === idx ? { ...c, label: e.target.value } : c))
                          )
                        }
                        className="sm:col-span-4 px-2.5 py-2 rounded-lg border border-teal-800/15 bg-white text-[12px]"
                      />
                      <input
                        type="text"
                        placeholder="Batas (mis. <120/80 mmHg)"
                        value={item.range}
                        onChange={(e) =>
                          setClassifications((prev) =>
                            prev.map((c, i) => (i === idx ? { ...c, range: e.target.value } : c))
                          )
                        }
                        className="sm:col-span-3 px-2.5 py-2 rounded-lg border border-teal-800/15 bg-white font-mono text-[12px]"
                      />
                      <input
                        type="text"
                        placeholder="Catatan singkat"
                        value={item.note ?? ''}
                        onChange={(e) =>
                          setClassifications((prev) =>
                            prev.map((c, i) => (i === idx ? { ...c, note: e.target.value } : c))
                          )
                        }
                        className="sm:col-span-4 px-2.5 py-2 rounded-lg border border-teal-800/15 bg-white text-[12px]"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setClassifications((prev) =>
                            prev.length > 1 ? prev.filter((_, i) => i !== idx) : prev
                          )
                        }
                        className="sm:col-span-1 p-1.5 rounded-lg text-rose-600 hover:bg-rose-50 justify-self-end cursor-pointer"
                        aria-label="Hapus klasifikasi"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* B. Penyebab & Alur */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-[12px] font-extrabold text-teal-900 mb-1">
                    B1. Faktor Penyebab (1 poin per baris)
                  </label>
                  <textarea
                    rows={4}
                    value={causesText}
                    onChange={(e) => setCausesText(e.target.value)}
                    placeholder={'Penyebab 1\nPenyebab 2\nPenyebab 3'}
                    className="w-full px-3 py-2 rounded-xl border border-teal-800/18 text-[12.5px] focus:outline-none focus:border-teal-600"
                  />
                </div>
                <div>
                  <label className="block text-[12px] font-extrabold text-teal-900 mb-1">
                    B2. Alur Sebab-Akibat (1 langkah per baris)
                  </label>
                  <textarea
                    rows={4}
                    value={causalFlowText}
                    onChange={(e) => setCausalFlowText(e.target.value)}
                    placeholder={'Langkah 1\nLangkah 2\nLangkah 3'}
                    className="w-full px-3 py-2 rounded-xl border border-teal-800/18 text-[12.5px] focus:outline-none focus:border-teal-600"
                  />
                </div>
              </div>

              {/* C. Pencegahan & D. Penanganan */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-[12px] font-extrabold text-teal-900 mb-1">
                    C. Pencegahan &amp; Batasan Pola Hidup (1 poin/baris)
                  </label>
                  <textarea
                    rows={4}
                    value={preventionText}
                    onChange={(e) => setPreventionText(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-teal-800/18 text-[12.5px] focus:outline-none focus:border-teal-600"
                  />
                </div>
                <div>
                  <label className="block text-[12px] font-extrabold text-teal-900 mb-1">
                    D. Penanganan &amp; Pengobatan Umum (1 poin/baris)
                  </label>
                  <textarea
                    rows={4}
                    value={treatmentText}
                    onChange={(e) => setTreatmentText(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-teal-800/18 text-[12.5px] focus:outline-none focus:border-teal-600"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11.5px] font-bold text-amber-900 mb-1">
                  Catatan Konsultasi Dokter
                </label>
                <textarea
                  rows={2}
                  value={doctorNote}
                  onChange={(e) => setDoctorNote(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-amber-300 bg-amber-50/50 text-[12.5px] focus:outline-none focus:border-amber-500"
                />
              </div>

              {/* E. Daftar Pustaka */}
              <div className="rounded-2xl bg-[#f3faf7] border border-teal-800/12 p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-[13px] font-extrabold text-teal-900">
                    E. Daftar Pustaka &amp; Referensi Jurnal Ilmiah
                  </h3>
                  <button
                    type="button"
                    onClick={() => setReferences((prev) => [...prev, emptyReference()])}
                    className="inline-flex items-center gap-1 text-[11.5px] font-bold text-teal-700 hover:text-teal-900 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" /> Tambah Sitasi
                  </button>
                </div>

                {references.map((ref, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl bg-white border border-teal-800/12 p-3 space-y-2 relative"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-2">
                      <input
                        type="text"
                        placeholder="Penulis / Instansi"
                        value={ref.authors}
                        onChange={(e) =>
                          setReferences((prev) =>
                            prev.map((r, i) => (i === idx ? { ...r, authors: e.target.value } : r))
                          )
                        }
                        className="sm:col-span-9 px-2.5 py-1.5 rounded-lg border border-teal-800/15 text-[12px]"
                      />
                      <input
                        type="text"
                        placeholder="Tahun"
                        value={ref.year}
                        onChange={(e) =>
                          setReferences((prev) =>
                            prev.map((r, i) => (i === idx ? { ...r, year: e.target.value } : r))
                          )
                        }
                        className="sm:col-span-2 px-2.5 py-1.5 rounded-lg border border-teal-800/15 font-mono text-[12px]"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setReferences((prev) =>
                            prev.length > 1 ? prev.filter((_, i) => i !== idx) : prev
                          )
                        }
                        className="sm:col-span-1 p-1.5 rounded-lg text-rose-600 hover:bg-rose-50 justify-self-end cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <input
                      type="text"
                      placeholder="Judul Jurnal / Dokumen Resmi"
                      value={ref.title}
                      onChange={(e) =>
                        setReferences((prev) =>
                          prev.map((r, i) => (i === idx ? { ...r, title: e.target.value } : r))
                        )
                      }
                      className="w-full px-2.5 py-1.5 rounded-lg border border-teal-800/15 text-[12px]"
                    />
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      <input
                        type="text"
                        placeholder="Nama Jurnal / Penerbit"
                        value={ref.source}
                        onChange={(e) =>
                          setReferences((prev) =>
                            prev.map((r, i) => (i === idx ? { ...r, source: e.target.value } : r))
                          )
                        }
                        className="px-2.5 py-1.5 rounded-lg border border-teal-800/15 text-[12px]"
                      />
                      <input
                        type="text"
                        placeholder="Label DOI / Domain"
                        value={ref.doiOrUrl}
                        onChange={(e) =>
                          setReferences((prev) =>
                            prev.map((r, i) => (i === idx ? { ...r, doiOrUrl: e.target.value } : r))
                          )
                        }
                        className="px-2.5 py-1.5 rounded-lg border border-teal-800/15 font-mono text-[11.5px]"
                      />
                      <input
                        type="url"
                        placeholder="https://doi.org/..."
                        value={ref.url}
                        onChange={(e) =>
                          setReferences((prev) =>
                            prev.map((r, i) => (i === idx ? { ...r, url: e.target.value } : r))
                          )
                        }
                        className="px-2.5 py-1.5 rounded-lg border border-teal-800/15 font-mono text-[11.5px]"
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Gambar Opsional */}
              <div className="flex flex-wrap items-center gap-3">
                <label className="text-[12px] font-bold text-[#114a41]">
                  Gambar Ilustrasi (Opsional):
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageFile}
                  className="text-[12px] text-[#3a685e]"
                />
                {imageUrl && (
                  <button
                    type="button"
                    onClick={() => setImageUrl(undefined)}
                    className="text-[11.5px] font-semibold text-rose-600 underline cursor-pointer"
                  >
                    Hapus gambar
                  </button>
                )}
              </div>
            </form>

            {/* Footer */}
            <div className="px-6 py-3.5 bg-[#eff8f4] border-t border-teal-900/10 flex items-center justify-end gap-2.5 shrink-0">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl border border-teal-800/15 text-[#2c5d53] hover:bg-white text-[13px] font-semibold transition cursor-pointer"
              >
                Batal
              </button>
              <button
                type="submit"
                form="flashcard-editor-form"
                className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-gradient-to-r from-[#0e6257] to-[#1f9681] text-white text-[13px] font-bold shadow-md hover:brightness-110 transition cursor-pointer"
              >
                <Save className="w-4 h-4" />
                <span>Simpan Kartu</span>
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
