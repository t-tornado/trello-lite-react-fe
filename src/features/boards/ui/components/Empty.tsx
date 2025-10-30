import React from "react";

type EmptyBoardsProps = {
  onCreate: () => void;
};

export const EmptyBoards: React.FC<EmptyBoardsProps> = ({ onCreate }) => {
  return (
    <div className='flex flex-col items-center justify-center text-center w-full py-20 bg-white border border-dashed border-slate-300 rounded-xl'>
      <div className='w-12 h-12 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg mb-4'>
        <svg
          className='w-6 h-6 text-white'
          fill='none'
          stroke='currentColor'
          viewBox='0 0 24 24'
        >
          <path
            strokeLinecap='round'
            strokeLinejoin='round'
            strokeWidth='2'
            d='M12 4v16m8-8H4'
          ></path>
        </svg>
      </div>
      <h3 className='text-lg font-semibold text-slate-900'>No boards yet</h3>
      <p className='text-slate-600 mt-1 mb-4'>
        Create your first board to get started.
      </p>
      <button
        onClick={onCreate}
        className='px-4 h-10 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition-colors shadow-md text-sm font-medium'
      >
        Create Board
      </button>
    </div>
  );
};
