export interface User {
  id: string;
  name: string;
  email: string;
  initials: string;
  createdAt: string;
  updatedAt: string;
}

export interface Team {
  id: string;
  name: string;
  createdAt: string;
  updatedAt: string;
  users: User[];
  boards: Board[];
}

export interface Board {
  id: string;
  name: string;
  createdAt: string;
  updatedAt: string;
  team: Team;
  tasks: Task[];
}

export interface Task {
  id: string;
  title: string;
  description: string;
  createdAt: string;
  updatedAt: string;
  board: Board;
}
