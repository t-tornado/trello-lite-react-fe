export const BoardsPage = () => {
  return (
    <main className='max-w-7xl mx-auto px-6 py-8'>
      <div className='flex items-center justify-between mb-8'>
        <div>
          <h2 className='text-2xl font-semibold text-slate-900 mb-1'>
            My Boards
          </h2>
          <p className='text-slate-600'>Manage your projects and tasks</p>
        </div>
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
          Create Board
        </button>
      </div>

      <div className='flex flex-col sm:flex-row gap-4 mb-6'>
        <div className='flex-1 relative'>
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
            placeholder='Search boards...'
            className='w-full pl-10 pr-3 py-2 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent'
          />
        </div>
        <div className='flex gap-2'>
          <button className='px-3 py-2 bg-indigo-600 text-white rounded-lg transition-colors'>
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
          </button>
          <button className='px-3 py-2 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors'>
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
                d='M4 6h16M4 12h16M4 18h16'
              ></path>
            </svg>
          </button>
        </div>
      </div>

      <div className='mb-8'>
        <div className='flex items-center gap-2 mb-4'>
          <svg
            className='w-5 h-5 text-amber-500 fill-amber-500'
            fill='currentColor'
            viewBox='0 0 20 20'
          >
            <path d='M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z'></path>
          </svg>
          <h3 className='text-lg font-semibold text-slate-900'>
            Starred Boards
          </h3>
        </div>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'>
          <div className='bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-200 hover:-translate-y-1 cursor-pointer border border-slate-200'>
            <div className='p-6'>
              <div className='flex items-start justify-between mb-4'>
                <div className='w-12 h-12 bg-blue-500 rounded-lg'></div>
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
              <h4 className='text-lg font-semibold text-slate-900 mb-1 line-clamp-1'>
                Website Redesign
              </h4>
              <p className='text-slate-600 mb-4 line-clamp-2'>
                Q4 2025 marketing website overhaul
              </p>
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
                        d='M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z'
                      ></path>
                    </svg>
                    <span>5 members</span>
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
                    <span>2 hours ago</span>
                  </div>
                </div>
                <div className='space-y-1'>
                  <div className='flex items-center justify-between text-sm'>
                    <span className='text-slate-600'>Progress</span>
                    <span className='text-slate-900 font-medium'>12/24</span>
                  </div>
                  <div className='w-full bg-slate-200 rounded-full h-2'>
                    <div className='bg-blue-500 h-2 rounded-full'></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className='bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-200 hover:-translate-y-1 cursor-pointer border border-slate-200'>
            <div className='p-6'>
              <div className='flex items-start justify-between mb-4'>
                <div className='w-12 h-12 bg-purple-500 rounded-lg'></div>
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
              <h4 className='text-lg font-semibold text-slate-900 mb-1 line-clamp-1'>
                Mobile App Development
              </h4>
              <p className='text-slate-600 mb-4 line-clamp-2'>
                iOS and Android native apps
              </p>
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
                        d='M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z'
                      ></path>
                    </svg>
                    <span>8 members</span>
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
                    <span>1 day ago</span>
                  </div>
                </div>
                <div className='space-y-1'>
                  <div className='flex items-center justify-between text-sm'>
                    <span className='text-slate-600'>Progress</span>
                    <span className='text-slate-900 font-medium'>34/67</span>
                  </div>
                  <div className='w-full bg-slate-200 rounded-full h-2'>
                    <div
                      className='bg-purple-500 h-2 rounded-full'
                      style={{ width: "51%" }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div>
        <div className='flex items-center gap-2 mb-4'>
          <svg
            className='w-5 h-5 text-slate-600'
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
          <h3 className='text-lg font-semibold text-slate-900'>
            Recent Boards
          </h3>
        </div>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'>
          <div className='bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-200 hover:-translate-y-1 cursor-pointer border border-slate-200'>
            <div className='p-6'>
              <div className='flex items-start justify-between mb-4'>
                <div className='w-12 h-12 bg-green-500 rounded-lg'></div>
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
              <h4 className='text-lg font-semibold text-slate-900 mb-1 line-clamp-1'>
                Marketing Campaign
              </h4>
              <p className='text-slate-600 mb-4 line-clamp-2'>
                Social media and email campaigns
              </p>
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
                        d='M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z'
                      ></path>
                    </svg>
                    <span>4 members</span>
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
                    <span>3 days ago</span>
                  </div>
                </div>
                <div className='space-y-1'>
                  <div className='flex items-center justify-between text-sm'>
                    <span className='text-slate-600'>Progress</span>
                    <span className='text-slate-900 font-medium'>8/15</span>
                  </div>
                  <div className='w-full bg-slate-200 rounded-full h-2'>
                    <div
                      className='bg-green-500 h-2 rounded-full'
                      style={{ width: "53%" }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className='bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-200 hover:-translate-y-1 cursor-pointer border border-slate-200'>
            <div className='p-6'>
              <div className='flex items-start justify-between mb-4'>
                <div className='w-12 h-12 bg-orange-500 rounded-lg'></div>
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
              <h4 className='text-lg font-semibold text-slate-900 mb-1 line-clamp-1'>
                Customer Onboarding
              </h4>
              <p className='text-slate-600 mb-4 line-clamp-2'>
                Improve user experience flow
              </p>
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
                        d='M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z'
                      ></path>
                    </svg>
                    <span>3 members</span>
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

          <div className='bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-200 hover:-translate-y-1 cursor-pointer border border-slate-200'>
            <div className='p-6'>
              <div className='flex items-start justify-between mb-4'>
                <div className='w-12 h-12 bg-pink-500 rounded-lg'></div>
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
              <h4 className='text-lg font-semibold text-slate-900 mb-1 line-clamp-1'>
                Product Research
              </h4>
              <p className='text-slate-600 mb-4 line-clamp-2'>
                User interviews and surveys
              </p>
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
                        d='M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z'
                      ></path>
                    </svg>
                    <span>6 members</span>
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
                    <span>1 week ago</span>
                  </div>
                </div>
                <div className='space-y-1'>
                  <div className='flex items-center justify-between text-sm'>
                    <span className='text-slate-600'>Progress</span>
                    <span className='text-slate-900 font-medium'>12/12</span>
                  </div>
                  <div className='w-full bg-slate-200 rounded-full h-2'>
                    <div
                      className='bg-pink-500 h-2 rounded-full'
                      style={{ width: "100%" }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};
