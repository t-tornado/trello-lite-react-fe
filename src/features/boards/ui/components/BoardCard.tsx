import { SquarePen, Trash, Trash2 } from "lucide-react";
import { Board } from "../../types";
import { logger } from "../../../../shared/logger";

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
  logger.info("Board card", { board }, "BoardCard");
  const getTimeAgo = (date: string) => {
    const now = new Date();
    const diff = now.getTime() - new Date(date).getTime();
    const diffInDays = Math.floor(diff / (1000 * 60 * 60 * 24));
    return diffInDays > 0 ? `${diffInDays} days ago` : "Today";
  };

  return (
    <div
      onClick={() => onClick?.(board)}
      className='bg-white min-w-[300px] rounded-xl shadow-sm hover:shadow-lg transition-all duration-200 hover:-translate-y-1 cursor-pointer border border-slate-200'
    >
      <div className='p-6'>
        <div className='flex items-start justify-between mb-4'>
          <div
            className='w-12 h-12 rounded-lg'
            style={{ backgroundColor: board.color }}
          ></div>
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
              <SquarePen className='w-4 h-4 text-slate-500' />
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
              <Trash2 className='w-4 h-4 text-red-600' />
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
              <span>{getTimeAgo(board.createdAt)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
