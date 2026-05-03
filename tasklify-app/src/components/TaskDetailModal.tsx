import { useState } from "react";
import { taskService } from "../services/taskService";

export default function TaskDetailModal({ task, onClose, onUpdated }: any) {
  const [isEdit, setIsEdit] = useState(false);
  const [title, setTitle] = useState(task?.title || "");
  const [description, setDescription] = useState(task?.description || "");
  const [loading, setLoading] = useState(false);

  if (!task) return null;

  const handleUpdate = async () => {
    setLoading(true);
    try {
      await taskService.updateTask(task.id, { title, description });
      setIsEdit(false);
      onUpdated?.();
      onClose();
    } catch {
      alert("Gagal menyimpan perubahan.");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm("Yakin ingin menghapus task ini?")) return;
    try {
      await taskService.deleteTask(task.id);
      onUpdated?.();
      onClose();
    } catch {
      alert("Gagal menghapus task.");
    }
  };

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
      <div className="bg-[#0f0f18] border border-slate-700 rounded-2xl w-full max-w-lg shadow-2xl">
        {/* HEADER */}
        <div className="flex items-center justify-between p-6 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-violet-500" />
            <h2 className="text-base font-bold text-white">
              {isEdit ? "Edit Task" : "Detail Task"}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-slate-800 text-slate-500 hover:text-white transition-colors text-sm"
          >
            ✕
          </button>
        </div>

        {/* BODY */}
        <div className="p-6 space-y-4">
          {isEdit ? (
            <>
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-2 uppercase tracking-wider">Judul</label>
                <input
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-all"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  autoFocus
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-2 uppercase tracking-wider">Deskripsi</label>
                <textarea
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-all resize-none"
                  rows={4}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Tambahkan deskripsi..."
                />
              </div>
            </>
          ) : (
            <>
              <div>
                <p className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-1.5">Judul</p>
                <p className="text-base font-semibold text-white">{task.title}</p>
              </div>
              <div>
                <p className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-1.5">Deskripsi</p>
                <p className="text-sm text-slate-400 leading-relaxed whitespace-pre-wrap">
                  {task.description || (
                    <span className="text-slate-600 italic">Tidak ada deskripsi</span>
                  )}
                </p>
              </div>
              <div className="pt-2 border-t border-slate-800">
                <p className="text-xs text-slate-700 font-mono">ID: {task.id}</p>
              </div>
            </>
          )}
        </div>

        {/* FOOTER */}
        <div className="flex items-center justify-between p-6 pt-0">
          {isEdit ? (
            <>
              <button
                onClick={() => setIsEdit(false)}
                className="text-sm text-slate-500 hover:text-slate-300 transition-colors"
              >
                ← Kembali
              </button>
              <div className="flex gap-2">
                <button
                  onClick={onClose}
                  className="px-4 py-2.5 text-sm font-medium text-slate-400 border border-slate-700 rounded-xl hover:bg-slate-800 transition-colors"
                >
                  Batal
                </button>
                <button
                  onClick={handleUpdate}
                  disabled={loading}
                  className="px-5 py-2.5 text-sm font-semibold bg-violet-600 hover:bg-violet-500 text-white rounded-xl transition-colors disabled:opacity-50"
                >
                  {loading ? "Menyimpan..." : "Simpan"}
                </button>
              </div>
            </>
          ) : (
            <>
              <button
                onClick={handleDelete}
                className="text-sm font-medium text-slate-600 hover:text-red-400 flex items-center gap-1.5 transition-colors"
              >
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
                  <path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4h6v2"/>
                </svg>
                Hapus
              </button>
              <div className="flex gap-2">
                <button
                  onClick={onClose}
                  className="px-4 py-2.5 text-sm font-medium text-slate-400 border border-slate-700 rounded-xl hover:bg-slate-800 transition-colors"
                >
                  Tutup
                </button>
                <button
                  onClick={() => setIsEdit(true)}
                  className="px-5 py-2.5 text-sm font-semibold bg-violet-600 hover:bg-violet-500 text-white rounded-xl transition-colors"
                >
                  Edit Task
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}