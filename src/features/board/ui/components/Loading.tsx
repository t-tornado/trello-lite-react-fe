import { Loader } from "../../../../shared/design/atoms/Loader";

export const Loading = () => {
  return (
    <div className='w-full h-[calc(100vh-160px)] flex items-center justify-center'>
      <div className='flex items-center gap-3 text-slate-600'>
        <Loader />
        <span className='text-sm font-medium'>Loading board…</span>
      </div>
    </div>
  );
};
