"use client";
import { useSelector } from "react-redux";
import AddTodo from "@/components/AddTodo";
import Todos from "@/components/Todos";
import { fetchTodosRedux } from "@/store/slice";
import { useAppDispatch, type RootState } from "@/store";

export default function Home() {
  const dispatch = useAppDispatch();
  const { isLoading } = useSelector((state: RootState) => state.todo);

  return isLoading ? (
    <>Loading Todos</>
  ) : (
    <>
      <button onClick={() => dispatch(fetchTodosRedux())}>Fetch Todos</button>
      <AddTodo />
      <Todos />
    </>
  );
}
