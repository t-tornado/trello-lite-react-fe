import { Fragment } from "react/jsx-runtime";
import { BoardList as BoardListType } from "../../types";
import { TaskCard } from "./TaskCard";
import { NewTask } from "./NewTask";
import { DeleteTask } from "./DeleteTask";
import { useNewBoardTask } from "../../hooks/useNewBoardTask";
import { useDeleteBoardTask } from "../../hooks/useDeleteBoardTask";
import { BoardTaskType } from "../../../boards/types";

interface BoardListProps {
  list: BoardListType;
  boardId: string;
  tasks: BoardTaskType[];
  addBoardTask: (task: BoardTaskType) => void;
  deleteBoardTask: (id: string) => void;
  updateBoardTask: (task: BoardTaskType) => void;
}

export const BoardList = ({
  list,
  boardId,
  tasks,
  addBoardTask,
  deleteBoardTask,
  updateBoardTask,
}: BoardListProps) => {
  const {
    isOpen: isNewTaskModalOpen,
    onCloseNewTaskModal,
    onCreateNewTask,
    onOpenNewTaskModal,
  } = useNewBoardTask({
    addBoardTask,
  });

  const {
    isOpen: isDeleteTaskModalOpen,
    onCloseDeleteTaskModal,
    onOpenDeleteTaskModal,
    isLoading: isDeletingTask,
    handelOnSubmit: onDeleteBoardTask,
    taskToDelete,
  } = useDeleteBoardTask({
    onSuccess: deleteBoardTask,
  });

  return (
    <Fragment>
      <div
        className='flex-shrink-0 w-80 bg-slate-100 rounded-xl p-4 max-h-[calc(100vh-280px)] flex flex-col'
        id='list-todo'
      >
        <div className='flex items-center justify-between mb-4'>
          <div className='flex items-center gap-2'>
            <div
              className='w-3 h-3 rounded-full'
              style={{ backgroundColor: list.color }}
            ></div>
            <h3 className='text-lg font-semibold text-slate-900'>
              {list.label}
            </h3>
          </div>
          <button className='p-1 hover:bg-slate-200 rounded transition-colors'>
            <svg
              className='w-4 h-4 text-slate-600'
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
        <div
          className='flex-1 flex flex-col overflow-y-auto space-y-3 h-full mb-3'
          id='cards-todo'
        >
          {tasks.length > 0 ? (
            tasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                onDelete={onOpenDeleteTaskModal}
                onUpdate={updateBoardTask}
              />
            ))
          ) : (
            <div className='flex items-center justify-center min-h-[200px]'>
              <p className='text-slate-600 text-xs'>No tasks found</p>
            </div>
          )}
        </div>
        <div>
          <button
            onClick={onOpenNewTaskModal}
            className='w-full py-2 text-slate-600 hover:bg-slate-200 rounded transition-colors text-sm font-medium flex items-center justify-center gap-2'
          >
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
            Add Card
          </button>
        </div>
      </div>
      <NewTask
        isOpen={isNewTaskModalOpen}
        onClose={onCloseNewTaskModal}
        onSubmit={onCreateNewTask}
        boardId={boardId}
        status={list.type}
      />
      <DeleteTask
        isOpen={isDeleteTaskModalOpen}
        task={taskToDelete}
        onClose={onCloseDeleteTaskModal}
        onConfirm={onDeleteBoardTask}
        isLoading={isDeletingTask}
      />
    </Fragment>
  );
};
