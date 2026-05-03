import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

export default function TaskCard({ task, onDetail }: any) {
  const {
    attributes,
    listeners,
    setNodeRef,
    setActivatorNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: task.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.4 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="bg-[#0f0f18] border border-slate-800 rounded-xl mb-2.5 select-none hover:border-slate-600 transition-all group"
    >
      {/* DRAG HANDLE */}
      <div
        ref={setActivatorNodeRef}
        {...listeners}
        {...attributes}
        className="flex items-center gap-1 px-3 pt-3 pb-1.5 cursor-grab active:cursor-grabbing"
      >
        {[0, 1].map((row) => (
          <div key={row} className="flex gap-1">
            {[0, 1, 2].map((dot) => (
              <div key={dot} className="w-1 h-1 bg-slate-700 rounded-full" />
            ))}
          </div>
        ))}
      </div>

      {/* CONTENT */}
      <div className="px-3 pb-3">
        <p className="text-sm font-medium text-slate-200 leading-snug mb-1.5">
          {task.title}
        </p>
        {task.description && (
          <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed mb-2">
            {task.description}
          </p>
        )}

        <div className="flex items-center justify-between pt-2.5 border-t border-slate-800">
          <span className="text-[10px] text-slate-700 font-mono">
            #{task.id?.slice(0, 6)}
          </span>
          <button
            onClick={() => onDetail(task)}
            className="text-xs font-medium text-violet-500 hover:text-violet-300 transition-colors cursor-pointer"
          >
            Detail →
          </button>
        </div>
      </div>
    </div>
  );
}