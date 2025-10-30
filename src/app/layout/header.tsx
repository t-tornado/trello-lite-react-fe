import { authService } from "../../features/auth/services";
import { useAppAuth } from "../hooks/useAppAuth";
import { useAppStateActions } from "../hooks/useAppStateActions";

export const Header = () => {
  const { userState } = useAppAuth()[0];
  const { setUserState } = useAppStateActions();

  const handleSignOut = async () => {
    await authService.logout();
    setUserState({
      user: null,
      isAuthenticated: false,
    });
  };

  return (
    <header className='bg-white border-b border-slate-200'>
      <div className='!max-w-[1244px] mx-auto py-4'>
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
          {userState.isAuthenticated && (
            <div className='flex items-center gap-4'>
              <button className='flex items-center gap-2 hover:opacity-80 transition-opacity'>
                <div className='w-8 h-8 bg-indigo-600 rounded-full flex items-center justify-center text-white text-sm font-medium'>
                  {userState.user?.initials}
                </div>
              </button>
              <button
                onClick={handleSignOut}
                className='h-8 px-3 rounded-md border border-neutral-200 bg-white text-neutral-800 text-sm hover:bg-neutral-50 transition'
              >
                Sign out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
