export interface Todo {
  id: string;
  text: string;
}
export interface FetchTodo {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
}

export interface TodoInitialState {
  isLoading: boolean;
  isError: boolean;
  list: Todo[];
}
// export interface UpdateTodoPayload {
//   id: string;
//   updates: Partial<Omit<Todo, "id">>; // Can update any field except id
// }
