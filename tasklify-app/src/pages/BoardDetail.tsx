import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { boardService } from "../services/boardService";
import { taskService } from "../services/taskService";

import {
  DndContext,
  closestCorners,
  useSensor,
  useSensors,
  PointerSensor,
} from "@dnd-kit/core";

import ColumnDropZone from "../components/ColumnDropZone";
import TaskDetailModal from "../components/TaskDetailModal";
import CreateTaskModal from "../components/CreateTaskModal";

import { io } from "socket.io-client";

const socket = io("http://localhost:5000");

export default function BoardDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [board, setBoard] = useState<any>(null);
  const [selectedTask, setSelectedTask] = useState<any>(null);
  const [detailOpen, setDetailOpen] = useState(false);
  const [createOpen, setCreateOpen] = useState(false);

  const sensors = useSensors(useSensor(PointerSensor));

  const fetchBoard = async () => {
    const res = await boardService.getBoardDetail(id!);
    setBoard(res.data);
  };

  useEffect(() => {
    fetchBoard();
    socket.on("task:created", fetchBoard);
    socket.on("task:updated", fetchBoard);
    socket.on("task:deleted", fetchBoard);
    socket.on("task:moved", fetchBoard);
    return () => {
      socket.off("task:created");
      socket.off("task:updated");
      socket.off("task:deleted");
      socket.off("task:moved");
    };
  }, []);

  const handleDragEnd = async (event: any) => {
    const { active, over } = event;
    if (!over) return;
    try {
      await taskService.moveTask({ taskId: active.id, columnId: over.id, order: 0 });
    } catch (err) {
      console.error("Drag error:", err);
    }
  };

  if (!board) {
    return (
      <div className="min-h-screen bg-[#0a0a0f] flex items-center justify-center">
        <div className="flex flex-col items-center gap-3 text-slate-600">
          <div className="w-7 h-7 border-2 border-violet-600 border-t-transparent rounded-full animate-spin" />
          <span className="text-sm">Memuat board...</span>
        </div>
      </div>
    );
  }

  const totalTasks = board.columns?.reduce(
    (sum: number, col: any) => sum + (col.tasks?.length || 0),
    0
  );

  return (
    <div className="min-h-screen bg-[#0a0a0f]">
      {/* BOARD SUB-HEADER */}
      <div className="bg-[#0f0f18] border-b border-slate-800 px-4 sm:px-6 py-3.5">
        <div className="max-w-screen-xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={() => navigate("/dashboard")}
              className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-500 hover:text-white transition-colors flex-shrink-0"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>
              </svg>
            </button>

            <div
              className="w-2 h-2 rounded-full flex-shrink-0"
              style={{ backgroundColor: board.color || "#7c3aed" }}
            />

            <div className="min-w-0">
              <h1 className="font-bold text-white text-sm sm:text-base truncate">
                {board.title}
              </h1>
              {board.description && (
                <p className="text-xs text-slate-500 truncate hidden sm:block">
                  {board.description}
                </p>
              )}
            </div>
          </div>

          <div className="flex items-center gap-3 flex-shrink-0">
            <span className="hidden sm:flex items-center gap-1.5 text-xs text-slate-500 bg-slate-800 px-3 py-1.5 rounded-lg">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="9 11 12 14 22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>
              </svg>
              {totalTasks} task
            </span>
            <button
              onClick={() => setCreateOpen(true)}
              className="inline-flex items-center gap-1.5 bg-violet-600 hover:bg-violet-500 text-white px-4 py-2 rounded-xl font-semibold text-sm transition-colors"
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
              </svg>
              <span className="hidden sm:inline">Buat Task</span>
              <span className="sm:hidden">Task</span>
            </button>
          </div>
        </div>
      </div>

      {/* COLUMNS */}
      <div className="px-4 sm:px-6 py-6 max-w-screen-xl mx-auto">
        <DndContext sensors={sensors} collisionDetection={closestCorners} onDragEnd={handleDragEnd}>
          <div className="flex gap-4 overflow-x-auto pb-6">
            {board.columns.map((col: any) => (
              <ColumnDropZone
                key={col.id}
                column={col}
                onDetail={(task: any) => {
                  setSelectedTask(task);
                  setDetailOpen(true);
                }}
              />
            ))}
          </div>
        </DndContext>
      </div>

      {detailOpen && selectedTask && (
        <TaskDetailModal
          task={selectedTask}
          onClose={() => setDetailOpen(false)}
          onUpdated={fetchBoard}
        />
      )}

      {createOpen && (
        <CreateTaskModal
          board={board}
          onClose={() => setCreateOpen(false)}
          onCreated={fetchBoard}
        />
      )}
    </div>
  );
}