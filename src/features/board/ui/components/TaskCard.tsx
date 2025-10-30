export const TaskCard = () => {
  return (
    <div className='task-card bg-white rounded-lg p-4 shadow-sm hover:shadow-md transition-all cursor-pointer border-l-4 border-l-red-500'>
      <div className='flex items-start gap-2 mb-2'>
        <svg
          className='w-4 h-4 text-slate-400 flex-shrink-0 mt-0.5'
          fill='none'
          stroke='currentColor'
          viewBox='0 0 24 24'
        >
          <path
            stroke-linecap='round'
            stroke-linejoin='round'
            stroke-width='2'
            d='M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4'
          ></path>
        </svg>
        <div className='flex-1'>
          <h4 className='text-base font-medium text-slate-900 mb-1'>
            Design homepage mockups
          </h4>
          <p className='text-sm text-slate-600 line-clamp-2 mb-3'>
            Create high-fidelity designs for the new homepage
          </p>
        </div>
      </div>
      <div className='flex flex-wrap gap-1.5 mb-3'>
        <span className='px-2 py-0.5 bg-slate-100 text-slate-700 rounded text-xs font-medium'>
          Design
        </span>
        <span className='px-2 py-0.5 bg-slate-100 text-slate-700 rounded text-xs font-medium'>
          High Priority
        </span>
      </div>
      <div className='flex items-center justify-between'>
        <div className='flex -space-x-2'>
          <div className='w-6 h-6 bg-indigo-600 rounded-full border-2 border-white flex items-center justify-center text-white text-xs font-medium'>
            JD
          </div>
          <div className='w-6 h-6 bg-purple-600 rounded-full border-2 border-white flex items-center justify-center text-white text-xs font-medium'>
            SM
          </div>
        </div>
        <div className='flex items-center gap-1 text-red-600'>
          <svg
            className='w-3.5 h-3.5'
            fill='none'
            stroke='currentColor'
            viewBox='0 0 24 24'
          >
            <path
              stroke-linecap='round'
              stroke-linejoin='round'
              stroke-width='2'
              d='M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z'
            ></path>
          </svg>
          <span className='text-xs font-medium'>Nov 5</span>
        </div>
      </div>
    </div>
  );
};
