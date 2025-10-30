export const BoardHeader = () => {
  return (
    <header className='bg-white/80 mx-auto max-w-7xl backdrop-blur-sm border-b border-slate-200 sticky top-0 z-40'>
      <div className='px-6 py-4'>
        <div className='flex items-center justify-between mb-4'>
          <div className='flex items-center gap-4'>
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
                  d='M15 19l-7-7 7-7'
                ></path>
              </svg>
              Back to Boards
            </button>
            <div className='h-6 w-px bg-slate-300'></div>
            <div className='flex items-center gap-3'>
              <div className='w-10 h-10 bg-blue-500 rounded-lg'></div>
              <div>
                <h1 className='text-xl font-semibold text-slate-900'>
                  Website Redesign
                </h1>
                <p className='text-sm text-slate-600'>
                  Q4 2025 marketing website overhaul
                </p>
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
                  d='M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z'
                ></path>
              </svg>
              Share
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
          <button className='px-3 py-2 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors text-sm font-medium text-slate-700 flex items-center gap-2'>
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
                d='M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z'
              ></path>
            </svg>
            Filters
          </button>
          <div className='flex items-center gap-2'>
            <span className='text-sm text-slate-600'>Team:</span>
            <div className='flex -space-x-2'>
              <div className='w-8 h-8 bg-indigo-600 rounded-full border-2 border-white flex items-center justify-center text-white text-xs font-medium cursor-pointer hover:z-10 hover:scale-110 transition-transform'>
                JD
              </div>
              <div className='w-8 h-8 bg-purple-600 rounded-full border-2 border-white flex items-center justify-center text-white text-xs font-medium cursor-pointer hover:z-10 hover:scale-110 transition-transform'>
                SM
              </div>
              <div className='w-8 h-8 bg-green-600 rounded-full border-2 border-white flex items-center justify-center text-white text-xs font-medium cursor-pointer hover:z-10 hover:scale-110 transition-transform'>
                AK
              </div>
              <div className='w-8 h-8 bg-blue-600 rounded-full border-2 border-white flex items-center justify-center text-white text-xs font-medium cursor-pointer hover:z-10 hover:scale-110 transition-transform'>
                RW
              </div>
              <div className='w-8 h-8 bg-orange-600 rounded-full border-2 border-white flex items-center justify-center text-white text-xs font-medium cursor-pointer hover:z-10 hover:scale-110 transition-transform'>
                LM
              </div>
              <button className='w-8 h-8 rounded-full bg-slate-200 border-2 border-white flex items-center justify-center hover:bg-slate-300 transition-colors'>
                <svg
                  className='w-4 h-4 text-slate-600'
                  fill='none'
                  stroke='currentColor'
                  viewBox='0 0 24 24'
                >
                  <path
                    stroke-linecap='round'
                    stroke-linejoin='round'
                    stroke-width='2'
                    d='M12 4v16m8-8H4'
                  ></path>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
