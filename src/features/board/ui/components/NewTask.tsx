import { useMemo, useRef, useState } from "react";
import { CreateBoardTaskPayload } from "../../../boards/types";
import { BoardListType } from "../../types";

type NewTaskProps = {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (task: CreateBoardTaskPayload) => Promise<void> | void;
  boardId: string;
  status: BoardListType;
};

export const NewTask = ({
  isOpen,
  onClose,
  onSubmit,
  boardId,
  status,
}: NewTaskProps) => {
  const backdropRef = useRef<HTMLDivElement | null>(null);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState<string>("");
  const [submitting, setSubmitting] = useState(false);

  const canSubmit = useMemo(
    () =>
      title.trim().length > 0 &&
      description.trim().length > 0 &&
      status &&
      !submitting &&
      dueDate.trim().length > 0,
    [title, description, status, submitting, dueDate]
  );

  function onBackdrop(e: React.MouseEvent<HTMLDivElement>) {
    if (e.target === backdropRef.current) onClose();
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!canSubmit) return;

    setSubmitting(true);
    try {
      await onSubmit({
        boardId,
        status,
        title: title.trim(),
        description: description.trim() || "",
        dueDate: dueDate || "",
      });
      onClose();
    } finally {
      setSubmitting(false);
    }
  }

  if (!isOpen) return null;

  return (
    <div
      ref={backdropRef}
      onMouseDown={onBackdrop}
      className='fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4'
      role='dialog'
      aria-modal='true'
      aria-label='Create new task'
    >
      <div className='w-full max-w-lg bg-white rounded-2xl shadow-xl overflow-hidden'>
        <div className='px-6 py-4 border-b border-slate-200 flex items-center justify-between'>
          <h3 className='text-lg font-semibold text-slate-900'>New Task</h3>
          <button
            type='button'
            onClick={onClose}
            className='p-1 rounded hover:bg-slate-100'
            aria-label='Close new task modal'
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
              htmlFor='task-title'
              className='block text-sm font-medium text-slate-900'
            >
              Title
            </label>
            <input
              id='task-title'
              type='text'
              placeholder='e.g. Design new homepage'
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className='w-full h-11 px-3 py-2 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent'
              required
            />
          </div>

          <div className='space-y-2'>
            <label
              htmlFor='task-desc'
              className='block text-sm font-medium text-slate-900'
            >
              Description <span className='text-slate-400'>(optional)</span>
            </label>
            <textarea
              id='task-desc'
              rows={3}
              placeholder='Add more details for this task'
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className='w-full px-3 py-2 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none'
            />
          </div>

          <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
            <div className='space-y-2'>
              <label
                htmlFor='task-due'
                className='block text-sm font-medium text-slate-900'
              >
                Due date <span className='text-slate-400'>(optional)</span>
              </label>
              <input
                id='task-due'
                type='date'
                value={dueDate ? dueDate.substring(0, 10) : ""}
                onChange={(e) => {
                  const value = e.target.value;
                  setDueDate(value ? new Date(value).toISOString() : "");
                }}
                className='w-full h-11 px-3 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent'
              />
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
            <button
              type='submit'
              disabled={!canSubmit}
              className={`px-4 h-10 rounded-lg text-white text-sm font-medium shadow-md transition ${
                canSubmit
                  ? "bg-indigo-600 hover:bg-indigo-700"
                  : "bg-indigo-400 cursor-not-allowed"
              }`}
            >
              {submitting ? "Creating..." : "Create Task"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
