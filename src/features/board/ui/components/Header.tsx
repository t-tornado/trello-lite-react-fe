import { BoardSummary } from "../../../boards/types";

interface BoardHeaderProps {
  onBack: () => void;
  board: BoardSummary;
}

export const BoardHeader = ({ onBack, board }: BoardHeaderProps) => {
  return (
    <header className='bg-white/80 mx-auto max-w-7xl backdrop-blur-sm border-b border-slate-200 sticky top-0 z-40'>
      <div className='px-6 py-4'>
        <div className='flex items-center justify-between mb-4'>
          <div className='flex items-center gap-4'>
            <button
              onClick={onBack}
              className='px-3 py-1.5 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors text-sm font-medium text-slate-700 flex items-center gap-2'
            >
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
                  d='M15 19l-7-7 7-7'
                ></path>
              </svg>
              Back to Boards
            </button>
            <div className='h-6 w-px bg-slate-300'></div>
            <div className='flex items-center gap-3'>
              <div
                className='w-10 h-10 bg-blue-500 rounded-lg'
                style={{ backgroundColor: board.color }}
              ></div>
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
            <button className='px-3 py-1.5 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors text-sm font-medium text-slate-700 flex items-center gap-2'>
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
                  d='M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15'
                ></path>
              </svg>
              Refresh
            </button>
            <button className='p-2 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors'>
              <svg
                className='w-4 h-4 text-slate-700'
                fill='none'
                stroke='currentColor'
                viewBox='0 0 24 24'
              >
                <path
                  stroke-linecap='round'
                  stroke-linejoin='round'
                  stroke-width='2'
                  d='M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z'
                ></path>
              </svg>
            </button>
          </div>
        </div>

        <div className='flex items-center gap-3'>
          <div className='flex-1 max-w-md relative'>
            <svg
              className='absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400'
              fill='none'
              stroke='currentColor'
              viewBox='0 0 24 24'
            >
              <path
                stroke-linecap='round'
                stroke-linejoin='round'
                stroke-width='2'
                d='M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z'
              ></path>
            </svg>
            <input
              type='text'
              placeholder='Search tasks...'
              className='w-full pl-10 pr-3 py-2 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent'
            />
          </div>
        </div>
      </div>
    </header>
  );
};
