export const Header = () => {
  return (
    <div className='flex items-center justify-between mb-8'>
      <div>
        <h2 className='text-2xl font-semibold text-slate-900 mb-1'>Teams</h2>
        <p className='text-slate-600'>Collaborate with your team members</p>
      </div>
      <div className='flex gap-2'>
        <button className='px-4 py-2 bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 rounded-lg transition-colors font-medium flex items-center gap-2'>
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
              d='M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z'
            ></path>
          </svg>
          Join Team
        </button>
        <button className='px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition-colors shadow-md flex items-center gap-2 font-medium'>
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
              d='M12 4v16m8-8H4'
            ></path>
          </svg>
          Create Team
        </button>
      </div>
    </div>
  );
};
