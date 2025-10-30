export const Header = () => {
  return (
    <header className='bg-white border-b border-slate-200'>
      <div className='!max-w-[1244px] mx-auto px-6 py-4'>
        <div className='flex items-center justify-between'>
          <div className='flex items-center gap-3'>
            <div className='w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center'>
              <svg
                className='w-6 h-6 text-white'
                fill='none'
                stroke='currentColor'
                viewBox='0 0 24 24'
              >
                <path
                  stroke-linecap='round'
                  stroke-linejoin='round'
                  stroke-width='2'
                  d='M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4'
                ></path>
              </svg>
            </div>
            <h1 className='text-xl font-semibold text-slate-900'>
              Trello Lite
            </h1>
          </div>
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
                  d='M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z'
                ></path>
              </svg>
              Teams
            </button>
            <button className='flex items-center gap-2 hover:opacity-80 transition-opacity'>
              <div className='w-8 h-8 bg-indigo-600 rounded-full flex items-center justify-center text-white text-sm font-medium'>
                JD
              </div>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
