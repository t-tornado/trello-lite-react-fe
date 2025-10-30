export const TeamCard = () => {
  return (
    <div className='bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-200 border border-slate-200 cursor-pointer'>
      <div className='p-6'>
        <div className='flex items-start justify-between mb-4'>
          <div className='flex items-center gap-3'>
            <div className='w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center text-white text-xl font-semibold shadow-md'>
              D
            </div>
            <div>
              <h4 className='text-lg font-semibold text-slate-900'>
                Design Team
              </h4>
              <span className='inline-flex items-center px-2 py-0.5 bg-green-100 text-green-700 rounded-full text-xs font-medium'>
                <span className='w-1.5 h-1.5 bg-green-500 rounded-full mr-1'></span>
                Owner
              </span>
            </div>
          </div>
          <button className='p-1 hover:bg-slate-100 rounded transition-colors'>
            <svg
              className='w-4 h-4 text-slate-400'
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
        <p className='text-slate-600 mb-4'>UI/UX design and creative work</p>
        <div className='space-y-3'>
          <div className='flex items-center justify-between text-sm'>
            <div className='flex items-center gap-2'>
              <div className='flex -space-x-2'>
                <div className='w-6 h-6 bg-indigo-600 rounded-full border-2 border-white'></div>
                <div className='w-6 h-6 bg-purple-600 rounded-full border-2 border-white'></div>
                <div className='w-6 h-6 bg-green-600 rounded-full border-2 border-white'></div>
                <div className='w-6 h-6 bg-blue-600 rounded-full border-2 border-white'></div>
                <div className='w-6 h-6 bg-pink-600 rounded-full border-2 border-white flex items-center justify-center text-white text-xs font-medium'>
                  +3
                </div>
              </div>
              <span className='text-slate-600'>8 members</span>
            </div>
          </div>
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
                  d='M4 5a1 1 0 011-1h4a1 1 0 011 1v7a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM14 5a1 1 0 011-1h4a1 1 0 011 1v7a1 1 0 01-1 1h-4a1 1 0 01-1-1V5zM4 16a1 1 0 011-1h4a1 1 0 011 1v3a1 1 0 01-1 1H5a1 1 0 01-1-1v-3zM14 16a1 1 0 011-1h4a1 1 0 011 1v3a1 1 0 01-1 1h-4a1 1 0 01-1-1v-3z'
                ></path>
              </svg>
              <span>5 boards</span>
            </div>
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
              <span>Active today</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
