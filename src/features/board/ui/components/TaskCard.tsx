import { useState } from "react";
import { BoardTaskType } from "../../../boards/types";
import {
  showErrorToast,
  showSuccessToast,
} from "../../../../shared/ui-utils/showToast";
import { logger } from "../../../../shared/logger";
import { boardsService } from "../../../boards/service";
import { cn } from "../../../../shared/ui-utils/cn";
import { TASK_STATUSES } from "../../consts";

interface TaskCardProps {
  task: BoardTaskType;
  onDelete: (task: BoardTaskType) => void;
  onUpdate: (task: BoardTaskType) => void;
}

export const TaskCard = ({ task, onDelete, onUpdate }: TaskCardProps) => {
  const [isUpdating, setIsUpdating] = useState(false);

  const formatDueDate = (value?: string) => {
    if (!value) return "No due date";
    const d = new Date(value);
    if (isNaN(d.getTime())) return value;
    return d.toLocaleDateString(undefined, {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "todo":
        return "To Do";
      case "in-progress":
        return "In Progress";
      case "done":
        return "Done";
      default:
        return status;
    }
  };

  const updateTask = async (task: BoardTaskType) => {
    setIsUpdating(true);
    try {
      logger.info("Updating task", task, "TaskCard");
      await boardsService.updateBoardTask(task);
      await onUpdate(task);
      showSuccessToast("Task updated successfully");
    } catch (error) {
      logger.error("updateTask", { error }, "Update Task");
      showErrorToast("Failed to update task");
    } finally {
      setIsUpdating(false);
    }
  };

  const getStatusStyle = (status: string) => {
    const color = TASK_STATUSES.find((s) => s.type === status)?.color;
    if (!color) return {};
    return {
      borderLeftColor: color,
    };
  };

  return (
    <div
      style={getStatusStyle(task.status)}
      className={cn(
        `task-card relative bg-white rounded-lg p-4 shadow-sm hover:shadow-md transition-all cursor-pointer border-l-4 `
      )}
    >
      {isUpdating && (
        <div className='absolute inset-0 bg-white/80 rounded-lg flex items-center justify-center z-10'>
          <div className='flex items-center gap-2 text-slate-600'>
            <div className='w-4 h-4 border-2 border-slate-300 border-t-transparent rounded-full animate-spin'></div>
            <span className='text-sm font-medium'>Updating...</span>
          </div>
        </div>
      )}
      <div className='flex items-start gap-2 mb-2'>
        <div className='flex-1'>
          <h4 className='text-base font-medium text-slate-900 mb-1'>
            {task.title}
          </h4>
          <p className='text-sm text-slate-600 line-clamp-2 mb-3'>
            {task.description}
          </p>
        </div>
        <div className='flex items-center gap-1'>
          {task.status !== "done" && (
            <div className='flex gap-1'>
              {task.status === "todo" && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    updateTask({ ...task, status: "inProgress" });
                  }}
                  disabled={isUpdating}
                  className='p-1 hover:bg-yellow-50 rounded text-yellow-600 hover:text-yellow-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed'
                  title='Move to In Progress'
                >
                  <svg
                    className='w-4 h-4'
                    fill='none'
                    stroke='currentColor'
                    viewBox='0 0 24 24'
                  >
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      strokeWidth='2'
                      d='M13 7l5 5m0 0l-5 5m5-5H6'
                    />
                  </svg>
                </button>
              )}
              {task.status === "inProgress" && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    updateTask({ ...task, status: "done" });
                  }}
                  disabled={isUpdating}
                  className='p-1 hover:bg-green-50 rounded text-green-600 hover:text-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed'
                  title='Move to Done'
                >
                  <svg
                    className='w-4 h-4'
                    fill='none'
                    stroke='currentColor'
                    viewBox='0 0 24 24'
                  >
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      strokeWidth='2'
                      d='M5 13l4 4L19 7'
                    />
                  </svg>
                </button>
              )}
            </div>
          )}

          <button
            onClick={(e) => {
              e.stopPropagation();
              onDelete?.(task);
            }}
            disabled={isUpdating}
            className='p-1 hover:bg-red-50 rounded text-red-600 hover:text-red-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed'
            title='Delete task'
          >
            <svg
              className='w-4 h-4'
              fill='none'
              stroke='currentColor'
              viewBox='0 0 24 24'
            >
              <path
                strokeLinecap='round'
                strokeLinejoin='round'
                strokeWidth='2'
                d='M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6M9 7V4a1 1 0 011-1h4a1 1 0 011 1v3M4 7h16'
              />
            </svg>
          </button>
        </div>
      </div>
      <div className='flex flex-wrap gap-1.5 mb-3'>
        <span className='px-2 py-0.5 bg-slate-100 text-slate-700 rounded text-xs font-medium'>
          {getStatusLabel(task.status)}
        </span>
      </div>
      <div className='flex items-center justify-between'>
        <div className='flex items-center gap-1 text-red-600'>
          <svg
            className='w-3.5 h-3.5'
            fill='none'
            stroke='currentColor'
            viewBox='0 0 24 24'
          >
            <path
              strokeLinecap='round'
              strokeLinejoin='round'
              strokeWidth='2'
              d='M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z'
            ></path>
          </svg>
          <span className='text-xs font-medium'>
            {formatDueDate(task.dueDate)}
          </span>
        </div>
      </div>
    </div>
  );
};
