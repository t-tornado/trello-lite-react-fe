import { BoardList } from "./components/BoardList";
import { BoardHeader } from "./components/Header";

export const BoardPage = () => {
  return (
    <div className='w-full h-full'>
      <BoardHeader />
      <div className='flex justify-center w-full gap-4 overflow-x-auto mt-3'>
        <BoardList />
        <BoardList />
        <BoardList />
      </div>
    </div>
  );
};
