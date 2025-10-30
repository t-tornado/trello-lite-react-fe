import { useBoard } from "../hooks/useBoard";
import { BoardList as BoardListComponent } from "./components/BoardList";
import { BoardHeader } from "./components/Header";
import { Loading } from "./components/Loading";
import { ErrorPage } from "./components/ErrorPage";
import { TASK_STATUSES } from "../consts";
import { BoardListType } from "../types";

export const BoardPage = () => {
  const {
    board,
    isLoading,
    error,
    tasks,
    addBoardTask,
    deleteBoardTask,
    updateBoardTask,
    onViewBoards,
  } = useBoard();

  if (isLoading) return <Loading />;
  if (error) return <ErrorPage message={error} onRetry={() => {}} />;
  if (!board) return null;

  const getTasksByListType = (listType: BoardListType) => {
    return tasks.filter((task) => task.status === listType);
  };

  return (
    <div className='w-full h-full'>
      <BoardHeader onBack={onViewBoards} board={board} />
      <div className='flex justify-center w-full gap-4 overflow-x-auto mt-3'>
        {TASK_STATUSES.map((list) => (
          <BoardListComponent
            tasks={getTasksByListType(list.type)}
            addBoardTask={addBoardTask}
            deleteBoardTask={deleteBoardTask}
            updateBoardTask={updateBoardTask}
            key={list.type}
            list={list}
            boardId={board.id}
          />
        ))}
      </div>
    </div>
  );
};
