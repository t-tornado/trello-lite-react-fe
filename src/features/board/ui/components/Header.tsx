import { ChevronLeftIcon, FilePenLineIcon, Kanban } from "lucide-react";
import { BoardSummary } from "../../../boards/types";

interface BoardHeaderProps {
  onBack: () => void;
  board: BoardSummary;
  onEdit: () => void;
}

export const BoardHeader = ({ onBack, board, onEdit }: BoardHeaderProps) => {
  return (
    <header className='bg-white/80 mx-auto max-w-7xl backdrop-blur-sm border-b border-slate-200 sticky top-0 z-40'>
      <div className='px-6 py-4'>
        <div className='flex items-center justify-between mb-4'>
          <div className='flex items-center gap-4'>
            <button
              onClick={onBack}
              className='px-3 py-1.5 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors text-sm font-medium text-slate-700 flex items-center gap-2'
            >
              <ChevronLeftIcon className='w-4 h-4' />
              Back to Boards
            </button>
            <div className='h-6 w-px bg-slate-300'></div>
            <div className='flex items-center gap-3'>
              <div
                className='w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center'
                style={{ backgroundColor: board.color }}
              >
                <Kanban className='w-4 h-4 text-white' />
              </div>
              <div>
                <h1 className='text-xl font-semibold text-slate-900'>
                  {board.name}
                </h1>
                <p className='text-sm text-slate-600'>{board.description}</p>
              </div>
            </div>
            <button className='p-1 hover:bg-slate-100 rounded transition-colors'>
              <svg
                className='w-5 h-5 text-amber-500 fill-amber-500'
                fill='currentColor'
                viewBox='0 0 20 20'
              >
                <path d='M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z'></path>
              </svg>
            </button>
          </div>
          <div className='flex items-center gap-2'>
            <button
              onClick={onEdit}
              className='p-2 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors'
            >
              <FilePenLineIcon className='w-4 h-4' />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
