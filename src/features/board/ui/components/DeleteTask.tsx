import { useEffect, useRef, useState } from "react";
import { BoardTaskType } from "../../../boards/types";
import { Button } from "../../../../shared/design/atoms/Button";

type DeleteTaskProps = {
  isOpen: boolean;
  task: BoardTaskType | null;
  onClose: () => void;
  onConfirm: () => Promise<void> | void;
  isLoading: boolean;
};

export const DeleteTask = ({
  isOpen,
  task,
  onClose,
  onConfirm,
  isLoading,
}: DeleteTaskProps) => {
  const backdropRef = useRef<HTMLDivElement | null>(null);

  function onBackdrop(e: React.MouseEvent<HTMLDivElement>) {
    if (e.target === backdropRef.current) onClose();
  }

  async function handleDelete(e: React.FormEvent) {
    e.preventDefault();
    await onConfirm();
    onClose();
  }

  if (!isOpen || !task) return null;

  return (
    <div
      ref={backdropRef}
      onMouseDown={onBackdrop}
      className='fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4'
      role='dialog'
      aria-modal='true'
      aria-label='Delete task'
    >
      <div className='w-full max-w-md bg-white rounded-2xl shadow-xl overflow-hidden'>
        <div className='px-6 py-4 border-b border-slate-200 flex items-center justify-between'>
          <h3 className='text-lg font-semibold text-slate-900'>Delete Task</h3>
          <button
            type='button'
            onClick={onClose}
            className='p-1 rounded hover:bg-slate-100'
            aria-label='Close delete task modal'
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
              You are about to delete the task{" "}
              <span className='font-semibold text-slate-900'>
                "{task.title}"
              </span>
              . This action cannot be undone.
            </p>
            <div className='bg-slate-50 rounded-lg p-3'>
              <p className='text-xs text-slate-600'>
                <span className='font-medium'>Status:</span> {task.status}
                {task.description && (
                  <>
                    <br />
                    <span className='font-medium'>Description:</span>{" "}
                    {task.description}
                  </>
                )}
              </p>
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
              disabled={isLoading}
              className={`px-4 h-10 rounded-lg text-white text-sm font-medium shadow-md transition ${
                isLoading
                  ? "bg-red-400 cursor-not-allowed"
                  : "bg-red-600 hover:bg-red-700"
              }`}
            >
              Delete Task
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};
