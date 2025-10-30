type ErrorProps = {
  message?: string;
  onRetry?: () => void;
};

export const ErrorPage = ({
  message = "Something went wrong loading this board.",
  onRetry,
}: ErrorProps) => {
  return (
    <div className='w-full h-[calc(100vh-160px)] flex items-center justify-center'>
      <div className='bg-white border border-red-200 rounded-xl shadow-sm p-5 max-w-md w-full text-center'>
        <div className='mx-auto mb-3 w-10 h-10 rounded-full bg-red-50 flex items-center justify-center'>
          <svg
            className='w-5 h-5 text-red-600'
            viewBox='0 0 24 24'
            fill='none'
            stroke='currentColor'
          >
            <path
              strokeLinecap='round'
              strokeLinejoin='round'
              strokeWidth='2'
              d='M12 9v4m0 4h.01M4.93 4.93l14.14 14.14M12 3a9 9 0 100 18 9 9 0 000-18z'
            />
          </svg>
        </div>
        <h3 className='text-sm font-semibold text-slate-900 mb-1'>
          Unable to load board
        </h3>
        <p className='text-sm text-slate-600 mb-4'>{message}</p>
        {onRetry && (
          <button
            onClick={onRetry}
            className='inline-flex items-center justify-center px-4 h-10 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-sm font-medium transition-colors'
          >
            Try again
          </button>
        )}
      </div>
    </div>
  );
};
