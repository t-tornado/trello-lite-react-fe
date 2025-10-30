import { useMemo, useRef, useState } from "react";
import { BoardSummary } from "../../types";
import { Button } from "../../../../shared/design/atoms/Button";

type DeleteBoardProps = {
  isOpen: boolean;
  board: BoardSummary | null; // shown in message
  onClose: () => void;
  onSubmit: () => Promise<void> ; // call service/repo in parent
  isLoading: boolean;
};

export const DeleteBoard = ({
  isOpen,
  board = null,
  onClose,
  onSubmit,
  isLoading,
}: DeleteBoardProps) => {
  const backdropRef = useRef<HTMLDivElement | null>(null);
  const [confirmText, setConfirmText] = useState("");

  const boardName = useMemo(() => board?.name || "", [board]);

  const canDelete = useMemo(
    () => confirmText.trim() === boardName.trim() && !isLoading,
    [confirmText, boardName, isLoading]
  );

  function onBackdrop(e: React.MouseEvent<HTMLDivElement>) {
    if (e.target === backdropRef.current) onClose();
  }

  async function handleDelete(e: React.FormEvent) {
    e.preventDefault();
    if (!canDelete) return;
    await onSubmit();
    onClose();
  }

  if (!isOpen || !board) return null;

  return (
    <div
      ref={backdropRef}
      onMouseDown={onBackdrop}
      className='fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4'
      role='dialog'
      aria-modal='true'
      aria-label='Delete board'
    >
      <div className='w-full max-w-md bg-white rounded-2xl shadow-xl overflow-hidden'>
        <div className='px-6 py-4 border-b border-slate-200 flex items-center justify-between'>
          <h3 className='text-lg font-semibold text-slate-900'>Delete Board</h3>
          <button
            type='button'
            onClick={onClose}
            className='p-1 rounded hover:bg-slate-100'
            aria-label='Close delete board modal'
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

        <form onSubmit={handleDelete} className='px-6 py-5 space-y-5'>
          <div className='space-y-3'>
            <p className='text-sm text-slate-700'>
              You are about to delete the board{" "}
              <span className='font-semibold text-slate-900'>{boardName}</span>.
              This action cannot be undone.
            </p>
            <div>
              <label
                htmlFor='confirm-name'
                className='block text-sm font-medium text-slate-900'
              >
                Type the board name to confirm
              </label>
              <input
                id='confirm-name'
                type='text'
                value={confirmText}
                onChange={(e) => setConfirmText(e.target.value)}
                placeholder={boardName}
                className='mt-1 w-full h-11 px-3 py-2 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent'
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
            <Button
              type='submit'
              isLoading={isLoading}
              disabled={!canDelete}
              className={`px-4 h-10 rounded-lg text-white text-sm font-medium shadow-md transition ${
                canDelete
                  ? "bg-red-600 hover:bg-red-700"
                  : "bg-red-400 cursor-not-allowed"
              }`}
            >
              {"Delete Board"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};
