import { useBoard } from "../hooks/useBoard";
import { BoardList as BoardListComponent } from "./components/BoardList";
import { BoardHeader } from "./components/Header";
import { Loading } from "./components/Loading";
import { ErrorPage } from "./components/ErrorPage";
import { TASK_STATUSES } from "../consts";
import { BoardListType } from "../types";
import { Fragment } from "react/jsx-runtime";
import { CreateBoard } from "../../boards/ui/components/CreateBoard";
import { useEditBoard } from "../../boards/hooks/useEditBoard";
import { BoardSummary, UpdateBoardPayload } from "../../boards/types";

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
    updateBoard,
  } = useBoard();

  const {
    openEditBoardModal,
    onOpenEditBoardModal,
    onCloseEditBoardModal,
    onEditBoard,
    isLoading: isEditingBoard,
    boardToEdit,
  } = useEditBoard({
    onSuccess: (payload) => updateBoard(payload as BoardSummary),
  });

  if (isLoading) return <Loading />;
  if (error) return <ErrorPage message={error} onRetry={() => {}} />;
  if (!board) return null;

  const getTasksByListType = (listType: BoardListType) => {
    return tasks.filter((task) => task.status === listType);
  };

  return (
    <Fragment>
      <div className='w-full h-full'>
        <BoardHeader
          onBack={onViewBoards}
          board={board}
          onEdit={() => onOpenEditBoardModal(board)}
        />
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

      <CreateBoard
        isOpen={openEditBoardModal}
        onClose={onCloseEditBoardModal}
        onSubmit={async (payload) =>
          await onEditBoard(payload as UpdateBoardPayload)
        }
        isLoading={isEditingBoard}
        board={boardToEdit ?? undefined}
        mode='edit'
      />
    </Fragment>
  );
};
