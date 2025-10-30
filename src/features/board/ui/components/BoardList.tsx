import { TaskCard } from "./TaskCard";

export const BoardList = () => {
  return (
    <div
      className='flex-shrink-0 w-80 bg-slate-100 rounded-xl p-4 max-h-[calc(100vh-280px)] flex flex-col'
      id='list-todo'
    >
      <div className='flex items-center justify-between mb-4'>
        <div className='flex items-center gap-2'>
          <div className='w-3 h-3 bg-slate-500 rounded-full'></div>
          <h3 className='text-lg font-semibold text-slate-900'>To Do</h3>
          <span className='px-2 py-0.5 bg-slate-200 text-slate-700 rounded-full text-xs font-medium'>
            3
          </span>
        </div>
        <button className='p-1 hover:bg-slate-200 rounded transition-colors'>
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
              d='M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z'
            ></path>
          </svg>
        </button>
      </div>
      <div className='flex-1 overflow-y-auto space-y-3 mb-3' id='cards-todo'>
        <TaskCard />
        <TaskCard />
        <TaskCard />
        <TaskCard />
        <TaskCard />
        <TaskCard />
        <TaskCard />
      </div>
      <div>
        <button className='w-full py-2 text-slate-600 hover:bg-slate-200 rounded transition-colors text-sm font-medium flex items-center justify-center gap-2'>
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
          Add Card
        </button>
      </div>
    </div>
  );
};
