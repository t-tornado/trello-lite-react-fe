import { useState } from "react";
import { useAuth } from "../hooks/useAuth";
import { Button } from "../../../shared/design/atoms/Button";

export const AuthPage = () => {
  const { login, isLoading } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    await login({ email, password });
  };

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
  };

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPassword(e.target.value);
  };

  return (
    <div className='flex-1 flex items-center justify-center p-4'>
      <div className='w-full max-w-md bg-white rounded-2xl shadow-xl'>
        <div className='px-6 pt-8 pb-6 space-y-4 text-center'>
          <div className='flex justify-center'>
            <div className='w-14 h-14 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg'>
              <svg
                className='w-8 h-8 text-white'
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
          </div>
          <div>
            <h1 className='text-3xl font-semibold text-slate-900'>
              Trello Lite
            </h1>
            <p className='mt-2 text-slate-600'>
              Sign in to manage your projects and tasks
            </p>
          </div>
        </div>
        <div className='px-6 pb-8'>
          <form id='loginForm' className='space-y-5'>
            <div className='space-y-2'>
              <label
                htmlFor='email'
                className='block text-sm font-medium text-slate-900'
              >
                Email address
              </label>
              <input
                onChange={handleEmailChange}
                value={email}
                id='email'
                type='email'
                placeholder='you@company.com'
                required
                className='w-full h-11 px-3 py-2 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all'
              />
            </div>

            <div className='space-y-2'>
              <div className='flex items-center justify-between'>
                <label
                  htmlFor='password'
                  className='block text-sm font-medium text-slate-900'
                >
                  Password
                </label>
                <button
                  type='button'
                  className='text-sm text-indigo-600 hover:text-indigo-700 transition-colors'
                >
                  Forgot password?
                </button>
              </div>
              <input
                onChange={handlePasswordChange}
                value={password}
                id='password'
                type='password'
                placeholder='Enter your password'
                required
                className='w-full h-11 px-3 py-2 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all'
              />
            </div>

            <Button
              onClick={handleSubmit}
              type='submit'
              className='w-full h-11 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-lg transition-colors shadow-md hover:shadow-lg'
              isLoading={isLoading}
            >
              Sign in
            </Button>
          </form>

          <div className='mt-6 text-center'>
            <p className='text-slate-600'>
              Don't have an account?
              <button className='text-indigo-600 hover:text-indigo-700 transition-colors font-medium'>
                Sign up
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
