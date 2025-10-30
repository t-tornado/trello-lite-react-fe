import { Fragment } from "react/jsx-runtime";
import { BoardCard } from "./components/BoardCard";
import { CreateBoard } from "./components/CreateBoard";
import { useBoards } from "../hooks/useBoards";
import { useAppBoards } from "../../../app/hooks/useAppBoards";
import { EmptyBoards } from "./components/Empty";
import { useDeleteBoard } from "../hooks/useDeleteBoard";
import { DeleteBoard } from "./components/Delete";

export const BoardsPage = () => {
  const boards = useAppBoards();
  const {
    openNewBoardModal,
    onOpenNewBoardModal,
    onCloseNewBoardModal,
    isCreatingNewBoard,
    onCreateNewBoard,
    handleClickBoard,
  } = useBoards();

  const {
    openDeleteBoardModal,
    onOpenDeleteBoardModal,
    onCloseDeleteBoardModal,
    isDeletingBoard,
    onSubmit: onDeleteBoard,
    boardToDelete,
  } = useDeleteBoard();

  return (
    <Fragment>
      <div className='min-w-[1240px] h-full mx-auto py-8'>
        <div className='flex items-center justify-between mb-8'>
          <div>
            <h2 className='text-2xl font-semibold text-slate-900 mb-1'>
              My Boards
            </h2>
            <p className='text-slate-600'>Manage your projects and tasks</p>
          </div>
          <button
            onClick={onOpenNewBoardModal}
            className='px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition-colors shadow-md flex items-center gap-2 font-medium'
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
            Create Board
          </button>
        </div>

        <div className='flex flex-col sm:flex-row gap-4 mb-6'>
          <div className='flex-1 relative'>
            <svg
              className='absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400'
              fill='none'
              stroke='currentColor'
              viewBox='0 0 24 24'
            >
              <path
                stroke-linecap='round'
                stroke-linejoin='round'
                stroke-width='2'
                d='M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z'
              ></path>
            </svg>
            <input
              type='text'
              placeholder='Search boards...'
              className='w-full pl-10 pr-3 py-2 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent'
            />
          </div>
        </div>

        <div className='pb-1'>
          <div className='flex flex-col gap-4'>
            <h3 className='text-lg font-semibold text-slate-900'>My Boards</h3>
            <div className='flex flex-wrap gap-4 overflow-y-auto max-h-[calc(100vh-240px)]'>
              {boards.length === 0 ? (
                <EmptyBoards onCreate={onOpenNewBoardModal} />
              ) : (
                boards.map((board) => (
                  <BoardCard
                    key={board.id}
                    board={board}
                    onDelete={() => onOpenDeleteBoardModal(board)}
                    onClick={() => handleClickBoard(board)}
                  />
                ))
              )}
            </div>
          </div>
        </div>
      </div>
      <CreateBoard
        isOpen={openNewBoardModal}
        onClose={onCloseNewBoardModal}
        onSubmit={onCreateNewBoard}
        isLoading={isCreatingNewBoard}
      />
      <DeleteBoard
        isOpen={openDeleteBoardModal}
        board={boardToDelete}
        onClose={onCloseDeleteBoardModal}
        onSubmit={onDeleteBoard}
        isLoading={isDeletingBoard}
      />
    </Fragment>
  );
};
