import { Board } from "../../types";

export const BoardCard = ({
  board,
  onEdit,
  onDelete,
  onClick,
}: {
  board: Board;
  onEdit?: (board: Board) => void;
  onDelete?: (board: Board) => void;
  onClick?: (board: Board) => void;
}) => {
  return (
    <div
      onClick={() => onClick?.(board)}
      className='bg-white min-w-[300px] rounded-xl shadow-sm hover:shadow-lg transition-all duration-200 hover:-translate-y-1 cursor-pointer border border-slate-200'
    >
      <div className='p-6'>
        <div className='flex items-start justify-between mb-4'>
          <div className='w-12 h-12 bg-orange-500 rounded-lg'></div>
          <div className='flex items-center gap-1'>
            <button
              type='button'
              className='p-1 hover:bg-slate-100 rounded transition-colors'
              aria-label='Edit board'
              onClick={(e) => {
                e.stopPropagation();
                onEdit?.(board);
              }}
            >
              <svg
                className='w-4 h-4 text-slate-500'
                fill='none'
                stroke='currentColor'
                viewBox='0 0 24 24'
              >
                <path
                  stroke-linecap='round'
                  stroke-linejoin='round'
                  stroke-width='2'
                  d='M15.232 5.232l3.536 3.536M4 20h4l9.268-9.268a2 2 0 000-2.828l-1.172-1.172a2 2 0 00-2.828 0L4 16v4z'
                ></path>
              </svg>
            </button>
            <button
              type='button'
              className='p-1 hover:bg-red-50 rounded transition-colors'
              aria-label='Delete board'
              onClick={(e) => {
                e.stopPropagation();
                onDelete?.(board);
              }}
            >
              <svg
                className='w-4 h-4 text-red-600'
                fill='none'
                stroke='currentColor'
                viewBox='0 0 24 24'
              >
                <path
                  stroke-linecap='round'
                  stroke-linejoin='round'
                  stroke-width='2'
                  d='M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6M9 7V4a1 1 0 011-1h4a1 1 0 011 1v3M4 7h16'
                ></path>
              </svg>
            </button>
          </div>
        </div>
        <h4 className='text-lg font-semibold text-slate-900 mb-1 line-clamp-1'>
          {board.name}
        </h4>
        <p className='text-slate-600 mb-4 line-clamp-2'>{board.description}</p>
        <div className='space-y-3'>
          <div className='flex items-center justify-between text-sm text-slate-600'>
            <div className='flex items-center gap-1'>
              <svg
                className='w-4 h-4'
                fill='none'
                stroke='currentColor'
                viewBox='0 0 24 24'
              >
                <path
                  stroke-linecap='round'
                  stroke-linejoin='round'
                  stroke-width='2'
                  d='M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z'
                ></path>
              </svg>
              <span>5 days ago</span>
            </div>
          </div>
          <div className='space-y-1'>
            <div className='flex items-center justify-between text-sm'>
              <span className='text-slate-600'>Progress</span>
              <span className='text-slate-900 font-medium'>19/31</span>
            </div>
            <div className='w-full bg-slate-200 rounded-full h-2'>
              <div
                className='bg-orange-500 h-2 rounded-full'
                style={{ width: "61%" }}
              ></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
