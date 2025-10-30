import { useEffect, useState } from "react";
import { useAuth } from "../hooks/useAuth";
import { Button } from "../../../shared/design/atoms/Button";
import { useNavigate } from "react-router-dom";
import { useAppAuth } from "../../../app/hooks/useAppAuth";
export const AuthPage = () => {
  const { userState } = useAppAuth()[0];
  const navigate = useNavigate();

  const { login, isLoading } = useAuth();
  const [email, setEmail] = useState("");

  const handleSubmit = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    await login({ email });
  };

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
  };

  useEffect(() => {
    if (userState.user) {
      navigate("/boards");
    }
  }, [userState.user]);

  return (
    <div className='min-h-screen relative flex items-center justify-center p-4 bg-neutral-50 text-neutral-900'>
      <div
        aria-hidden
        className='pointer-events-none absolute inset-0 bg-[radial-gradient(1200px_600px_at_50%_-100px,rgba(0,0,0,0.06),transparent)]'
      />
      <div className='relative w-full max-w-md rounded-2xl border border-neutral-200/80 bg-white/85 shadow-lg backdrop-blur-sm'>
        <div className='px-6 pt-8 pb-6 space-y-4 text-center'>
          <div className='flex justify-center'>
            <div className='inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#4f46e5]/70 bg-white text-neutral-900 shadow-sm'>
              <svg
                className='w-5 h-5'
                fill='none'
                stroke='#4f46e5'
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
          </div>
          <div>
            <h1 className='text-xl font-semibold text-[#4f46e5] tracking-tight'>
              Sign in
            </h1>
            <p className='mt-1 text-sm text-neutral-500'>
              Continue to your offline task board.
            </p>
          </div>
        </div>
        <div className='px-6 pb-8'>
          <form id='loginForm' className='space-y-5'>
            <div className='space-y-2 text-left'>
              <label
                htmlFor='email'
                className='block text-sm font-medium text-neutral-900'
              >
                Email address
              </label>
              <input
                onChange={handleEmailChange}
                value={email}
                id='email'
                type='email'
                placeholder='you@example.com'
                required
                className='w-full h-11 px-3 py-2 bg-white border border-neutral-200 rounded-lg text-sm outline-none transition focus:border-neutral-300 focus:ring-2 focus:ring-neutral-200'
              />
            </div>

            <Button
              onClick={handleSubmit}
              type='submit'
              className='w-full h-11 flex items-center justify-center rounded-lg bg-[#4f46e5] hover:bg-[#4f46e5]/80 text-white text-sm font-medium transition shadow-sm'
              isLoading={isLoading}
            >
              Get Started
            </Button>

            <p className='text-center text-xs text-neutral-500'>
              Works fully offline. Your data stays on this device.
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};
