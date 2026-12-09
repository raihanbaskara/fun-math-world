import React, { useState, useEffect } from 'react';
import {
  Trash2,
  AlertTriangle,
  ShieldAlert,
  FileSpreadsheet,
  Database,
  UserX,
  UserCheck,
  X,
  Loader2,
  Check
} from 'lucide-react';
import { soundService } from '@/services/soundService';

export interface DeleteRecordModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (options: { excludeFromRekap: boolean; purgeStudentAntiCheat: boolean }) => Promise<void> | void;
  recordKind: 'lkpd' | 'evaluasi' | 'latsol';
  studentName: string;
  studentClass?: string;
  studentId: string;
  moduleTitle: string;
  scoreLabel: string;
  antiCheatCount: number;
  isAccountDeleted: boolean;
  hasOtherLatsolAntiCheat?: boolean;
  isDeleting?: boolean;
}

export const DeleteRecordModal: React.FC<DeleteRecordModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  recordKind,
  studentName,
  studentClass,
  studentId,
  moduleTitle,
  scoreLabel,
  antiCheatCount,
  isAccountDeleted,
  hasOtherLatsolAntiCheat = false,
  isDeleting = false,
}) => {
  const [excludeFromRekap, setExcludeFromRekap] = useState<boolean>(false);
  const [purgeStudentAntiCheat, setPurgeStudentAntiCheat] = useState<boolean>(isAccountDeleted && hasOtherLatsolAntiCheat);

  useEffect(() => {
    if (isOpen) {
      setExcludeFromRekap(isAccountDeleted);
      setPurgeStudentAntiCheat(isAccountDeleted && hasOtherLatsolAntiCheat);
    }
  }, [isOpen, isAccountDeleted, hasOtherLatsolAntiCheat]);

  if (!isOpen) return null;

  const kindLabel =
    recordKind === 'lkpd'
      ? 'Riwayat Pengumpulan LKPD'
      : recordKind === 'evaluasi'
      ? 'Riwayat Evaluasi Sumatif'
      : 'Catatan Anti-Cheat Latihan Soal';

  const handleConfirmClick = async () => {
    soundService.click();
    await onConfirm({
      excludeFromRekap: isAccountDeleted ? true : excludeFromRekap,
      purgeStudentAntiCheat: hasOtherLatsolAntiCheat ? purgeStudentAntiCheat : false,
    });
  };

  return (
    <div
      className="fixed inset-0 z-[1000] flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
      aria-labelledby="delete-record-modal-title"
      onClick={() => {
        if (!isDeleting) onClose();
      }}
    >
      {/* Double-Bezel Outer Shell */}
      <div
        className="w-full max-w-xl p-1.5 rounded-[2rem] bg-rose-100/90 dark:bg-rose-950/50 border-3 border-slate-950 dark:border-slate-700 shadow-[10px_10px_0px_0px_#0f172a] transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] animate-in zoom-in-95"
        onClick={e => e.stopPropagation()}
      >
        {/* Double-Bezel Inner Core */}
        <div className="rounded-[calc(2rem-0.375rem)] bg-[#fffdf5] dark:bg-[#111827] border-2 border-slate-950 dark:border-slate-800 overflow-hidden">
          {/* Top Header */}
          <div className="px-6 py-5 bg-rose-50 dark:bg-rose-950/30 border-b-2 border-slate-950 dark:border-slate-800 flex items-start justify-between gap-4">
            <div className="flex items-start gap-3.5 min-w-0">
              <div className="w-11 h-11 rounded-2xl bg-[#E11D48] text-white border-2 border-slate-950 shadow-[2px_2px_0px_0px_#0f172a] flex items-center justify-center shrink-0">
                <AlertTriangle size={20} strokeWidth={2.5} />
              </div>
              <div className="min-w-0 space-y-1">
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-white dark:bg-slate-900 text-rose-700 dark:text-rose-300 border border-slate-950 dark:border-rose-700 font-mono text-[10px] font-black uppercase tracking-[0.14em]">
                  {kindLabel}
                </span>
                <h2
                  id="delete-record-modal-title"
                  className="text-lg sm:text-xl font-black tracking-tight text-slate-950 dark:text-slate-100 leading-snug"
                >
                  Hapus Riwayat Siswa Ini?
                </h2>
              </div>
            </div>

            <button
              type="button"
              disabled={isDeleting}
              onClick={() => {
                soundService.click();
                onClose();
              }}
              aria-label="Tutup modal konfirmasi"
              className="w-10 h-10 rounded-xl bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-950 dark:text-slate-100 border-2 border-slate-950 dark:border-slate-700 flex items-center justify-center shrink-0 cursor-pointer transition-transform duration-200 active:scale-95 disabled:opacity-50"
            >
              <X size={18} />
            </button>
          </div>

          {/* Body Content */}
          <div className="p-6 space-y-5 max-h-[70vh] overflow-y-auto">
            {/* Target Summary Bento Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 p-4 rounded-2xl bg-white dark:bg-slate-900 border-2 border-slate-950 dark:border-slate-700 shadow-[3px_3px_0px_0px_#0f172a]">
              <div className="sm:col-span-7 space-y-1.5 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-black text-sm sm:text-base text-slate-950 dark:text-slate-100 truncate">
                    {studentName}
                  </span>
                  {isAccountDeleted ? (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-rose-100 dark:bg-rose-950/70 text-rose-800 dark:text-rose-200 border border-rose-700 font-mono text-[10px] font-black uppercase">
                      <UserX size={11} />
                      <span>Akun Terhapus</span>
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-emerald-100 dark:bg-emerald-950/60 text-emerald-900 dark:text-emerald-200 border border-emerald-700 font-mono text-[10px] font-black uppercase">
                      <UserCheck size={11} />
                      <span>Akun Aktif</span>
                    </span>
                  )}
                </div>
                <p className="text-xs font-mono font-bold text-slate-600 dark:text-slate-400 truncate">
                  {studentClass || 'Kelas 7'} &bull; ID: {studentId}
                </p>
                <p className="text-xs font-bold text-slate-800 dark:text-slate-300 line-clamp-1">
                  {moduleTitle}
                </p>
              </div>

              <div className="sm:col-span-5 flex sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-2 border-t sm:border-t-0 sm:border-l border-slate-200 dark:border-slate-800 pt-2.5 sm:pt-0 sm:pl-3">
                <div className="text-left sm:text-right">
                  <span className="block font-mono text-[10px] font-black uppercase tracking-wider text-slate-500">
                    Nilai Tercatat
                  </span>
                  <span className="font-mono text-base font-black text-slate-950 dark:text-slate-100">
                    {scoreLabel}
                  </span>
                </div>
                <span
                  className={`px-2.5 py-1 rounded-lg font-mono text-[11px] font-black border ${
                    antiCheatCount > 0
                      ? 'bg-rose-100 text-rose-900 border-rose-700'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-700'
                  }`}
                >
                  Anti-Cheat: {antiCheatCount}x
                </span>
              </div>
            </div>

            {/* Automatic Cascading Impact List */}
            <div className="space-y-2.5">
              <p className="font-mono text-[11px] font-black uppercase tracking-wider text-slate-600 dark:text-slate-400">
                Dampak Penghapusan Otomatis
              </p>

              <div className="space-y-2 text-xs font-bold text-slate-800 dark:text-slate-200">
                <div className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-300 dark:border-slate-700">
                  <Database size={15} className="text-rose-600 shrink-0 mt-0.5" />
                  <span>
                    Menghapus permanen lembar jawaban &amp; foto dari Cloud Supabase (dilindungi <i>tombstone</i> agar tidak muncul lagi saat <i>refresh</i> di perangkat lain).
                  </span>
                </div>

                <div className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-300 dark:border-slate-700">
                  <ShieldAlert size={15} className="text-rose-600 shrink-0 mt-0.5" />
                  <span>
                    {antiCheatCount > 0
                      ? `Menghapus otomatis ${antiCheatCount}x catatan keluar tab milik siswa ini di Audit Integritas Ujian (Anti-Cheat).`
                      : 'Memastikan tidak ada catatan integritas ujian dari pengumpulan ini pada Audit Integritas Ujian (Anti-Cheat).'}
                  </span>
                </div>

                <div className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-300 dark:border-slate-700">
                  <FileSpreadsheet size={15} className="text-rose-600 shrink-0 mt-0.5" />
                  <span>
                    {isAccountDeleted
                      ? 'Akun siswa ini sudah dihapus di Admin: nama dan nilainya dipastikan bersih dari Rekap Nilai & Ekspor Excel (.xlsx).'
                      : 'Nilai modul ini pada Rekap Nilai & Ekspor Excel (.xlsx) akan langsung dibersihkan.'}
                  </span>
                </div>
              </div>
            </div>

            {/* Optional Controls */}
            {recordKind !== 'latsol' && (!isAccountDeleted || hasOtherLatsolAntiCheat) ? (
              <div className="space-y-2.5 pt-1">
                {!isAccountDeleted && (
                  <label className="flex items-start gap-3 p-3.5 rounded-2xl bg-amber-50/90 dark:bg-amber-950/30 border-2 border-slate-950 dark:border-amber-700 cursor-pointer select-none transition-colors hover:bg-amber-100/80 dark:hover:bg-amber-950/50">
                    <button
                      type="button"
                      role="checkbox"
                      aria-checked={excludeFromRekap}
                      onClick={() => {
                        soundService.click();
                        setExcludeFromRekap(prev => !prev);
                      }}
                      className={`mt-0.5 w-5 h-5 rounded-md border-2 border-slate-950 flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
                        excludeFromRekap ? 'bg-slate-950 text-[#ffe600]' : 'bg-white dark:bg-slate-900'
                      }`}
                    >
                      {excludeFromRekap && <Check size={13} strokeWidth={3} />}
                    </button>
                    <div className="space-y-0.5">
                      <span className="block text-xs font-black text-slate-950 dark:text-slate-100">
                        Hapus juga nama siswa ini dari Rekap Nilai &amp; Ekspor Excel (.xlsx)
                      </span>
                      <span className="block text-[11px] font-bold text-slate-600 dark:text-slate-400">
                        Baris nama siswa disembunyikan dari tabel rekap &amp; file Excel (dapat dipulihkan kapan saja atau muncul otomatis jika siswa mengumpulkan tugas baru).
                      </span>
                    </div>
                  </label>
                )}

                {hasOtherLatsolAntiCheat && (
                  <label className="flex items-start gap-3 p-3.5 rounded-2xl bg-rose-50/80 dark:bg-rose-950/30 border-2 border-slate-950 dark:border-rose-700 cursor-pointer select-none transition-colors hover:bg-rose-100/80 dark:hover:bg-rose-950/50">
                    <button
                      type="button"
                      role="checkbox"
                      aria-checked={purgeStudentAntiCheat}
                      onClick={() => {
                        soundService.click();
                        setPurgeStudentAntiCheat(prev => !prev);
                      }}
                      className={`mt-0.5 w-5 h-5 rounded-md border-2 border-slate-950 flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
                        purgeStudentAntiCheat ? 'bg-[#E11D48] text-white' : 'bg-white dark:bg-slate-900'
                      }`}
                    >
                      {purgeStudentAntiCheat && <Check size={13} strokeWidth={3} />}
                    </button>
                    <div className="space-y-0.5">
                      <span className="block text-xs font-black text-slate-950 dark:text-slate-100">
                        Bersihkan juga sisa log Anti-Cheat Latsol milik siswa ini
                      </span>
                      <span className="block text-[11px] font-bold text-slate-600 dark:text-slate-400">
                        Menghapus seluruh catatan pelanggaran pindah tab Latsol agar nama siswa benar-benar bersih di Audit Integritas Ujian.
                      </span>
                    </div>
                  </label>
                )}
              </div>
            ) : null}
          </div>

          {/* Footer Action Bar */}
          <div className="px-6 py-4 bg-white dark:bg-slate-900/90 border-t-2 border-slate-950 dark:border-slate-800 flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-end gap-3">
            <button
              type="button"
              disabled={isDeleting}
              onClick={() => {
                soundService.click();
                onClose();
              }}
              className="min-h-[44px] px-5 py-2.5 rounded-xl bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-950 dark:text-slate-100 font-mono text-xs font-black uppercase tracking-wider border-2 border-slate-950 dark:border-slate-600 shadow-[2px_2px_0px_0px_#0f172a] transition-all duration-200 ease-[cubic-bezier(0.32,0.72,0,1)] active:translate-x-0.5 active:translate-y-0.5 cursor-pointer disabled:opacity-50"
            >
              Batal
            </button>

            <button
              type="button"
              disabled={isDeleting}
              onClick={handleConfirmClick}
              className="min-h-[44px] px-6 py-2.5 rounded-xl bg-[#E11D48] hover:bg-rose-700 text-white font-mono text-xs font-black uppercase tracking-wider border-2 border-slate-950 shadow-[3px_3px_0px_0px_#0f172a] transition-all duration-200 ease-[cubic-bezier(0.32,0.72,0,1)] active:translate-x-0.5 active:translate-y-0.5 cursor-pointer flex items-center justify-center gap-2 disabled:opacity-60"
            >
              {isDeleting ? (
                <>
                  <Loader2 size={15} className="animate-spin" />
                  <span>Menghapus &amp; Sinkron...</span>
                </>
              ) : (
                <>
                  <Trash2 size={15} />
                  <span>Hapus Permanen</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeleteRecordModal;
