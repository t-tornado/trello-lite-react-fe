import { useEffect, useMemo, useRef, useState } from "react";
import {
  BoardSummary,
  CreateBoardPayload,
  UpdateBoardPayload,
} from "../../types";
import { Button } from "../../../../shared/design/atoms/Button";

type CreateBoardProps = {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (payload: CreateBoardPayload | UpdateBoardPayload) => Promise<void>;
  isLoading: boolean;
  board?: BoardSummary;
  mode?: "create" | "edit";
};

const COLORS = [
  { id: "slate", className: "bg-slate-500" },
  { id: "blue", className: "bg-blue-500" },
  { id: "indigo", className: "bg-indigo-500" },
  { id: "purple", className: "bg-purple-500" },
  { id: "green", className: "bg-green-500" },
  { id: "orange", className: "bg-orange-500" },
  { id: "pink", className: "bg-pink-500" },
];

export const CreateBoard = ({
  isOpen,
  onClose,
  onSubmit,
  isLoading,
  board,
  mode = "create",
}: CreateBoardProps) => {
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [color, setColor] = useState(COLORS[2].id);

  const canSubmit = useMemo(() => {
    return (
      !isLoading &&
      name.trim() !== "" &&
      color !== "" &&
      description.trim() !== ""
    );
  }, [isLoading, name, color, description]);

  useEffect(() => {
    if (!isOpen) {
      setTimeout(() => {
        setName("");
        setDescription("");
        setColor(COLORS[2].id);
      }, 150);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!board) return;
    if (board) {
      setName(board.name);
      setDescription(board.description);
      setColor(board.color);
    }
  }, [board]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!canSubmit) return;
    await onSubmit({ name, description, color });
    setName("");
    setDescription("");
    setColor(COLORS[2].id);
  }

  function handleBackdropClick(e: React.MouseEvent<HTMLDivElement>) {
    if (e.target === dialogRef.current) onClose();
  }

  if (!isOpen) return null;

  return (
    <div
      ref={dialogRef}
      onMouseDown={handleBackdropClick}
      className='fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4'
      role='dialog'
      aria-modal='true'
      aria-label='Create board'
    >
      <div className='w-full max-w-md bg-white rounded-2xl shadow-xl overflow-hidden'>
        <div className='px-6 py-4 border-b border-slate-200 flex items-center justify-between'>
          <h3 className='text-lg font-semibold text-slate-900'>
            {mode === "create" ? "Create Board" : "Edit Board"}
          </h3>
          <button
            type='button'
            onClick={onClose}
            className='p-1 rounded hover:bg-slate-100'
            aria-label='Close create board'
          >
            <svg
              className='w-5 h-5 text-slate-500'
              viewBox='0 0 20 20'
              fill='currentColor'
            >
              <path
                fillRule='evenodd'
                d='M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z'
                clipRule='evenodd'
              />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className='px-6 py-5 space-y-5'>
          <div className='space-y-2'>
            <label
              htmlFor='board-name'
              className='block text-sm font-medium text-slate-900'
            >
              Board name
            </label>
            <input
              id='board-name'
              type='text'
              placeholder='e.g. Website Redesign'
              value={name}
              onChange={(e) => setName(e.target.value)}
              className='w-full h-11 px-3 py-2 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent'
              required
            />
            <p className='text-xs text-slate-500'>
              A clear, short name works best.
            </p>
          </div>

          <div className='space-y-2'>
            <label
              htmlFor='board-desc'
              className='block text-sm font-medium text-slate-900'
            >
              Description <span className='text-slate-400'>(optional)</span>
            </label>
            <textarea
              id='board-desc'
              rows={3}
              placeholder='Briefly describe the goal of this board'
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className='w-full px-3 py-2 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none'
            />
          </div>

          <div className='space-y-2'>
            <span className='block text-sm font-medium text-slate-900'>
              Color
            </span>
            <div className='flex flex-wrap gap-2'>
              {COLORS.map((c) => (
                <button
                  key={c.id}
                  type='button'
                  onClick={() => setColor(c.id)}
                  aria-label={`Choose ${c.id} color`}
                  className={`w-8 h-8 rounded-lg ring-offset-2 transition ${
                    c.className
                  } ${
                    color === c.id
                      ? "ring-2 ring-indigo-600"
                      : "hover:ring-2 hover:ring-slate-300"
                  }`}
                />
              ))}
            </div>
          </div>

          <div className='flex items-center justify-end gap-2 pt-2'>
            <button
              type='button'
              onClick={onClose}
              className='px-4 h-10 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 text-slate-700 text-sm font-medium'
            >
              Cancel
            </button>
            <Button
              type='submit'
              isLoading={isLoading}
              disabled={!canSubmit}
              onClick={handleSubmit}
              className={`px-4 h-10 rounded-lg text-white text-sm font-medium shadow-md transition ${
                canSubmit
                  ? "bg-indigo-600 hover:bg-indigo-700"
                  : "bg-indigo-400 cursor-not-allowed"
              }`}
            >
              {mode === "create" ? "Create Board" : "Edit Board"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};
