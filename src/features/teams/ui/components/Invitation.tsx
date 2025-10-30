export const Invitation = () => {
  return (
    <div className='p-4 flex items-center justify-between hover:bg-slate-50 transition-colors'>
      <div className='flex items-center gap-4'>
        <div className='w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center text-white text-xl font-semibold shadow-md'>
          S
        </div>
        <div>
          <h4 className='font-semibold text-slate-900'>Sales Team</h4>
          <p className='text-sm text-slate-600'>
            Invited by Alex Kim • 5 days ago
          </p>
        </div>
      </div>
      <div className='flex gap-2'>
        <button className='px-4 py-2 bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 rounded-lg transition-colors font-medium text-sm'>
          Decline
        </button>
        <button className='px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition-colors font-medium text-sm'>
          Accept
        </button>
      </div>
    </div>
  );
};
