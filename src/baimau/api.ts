export type Todo = {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
};

export async function fetchNewsFeed(): Promise<Todo[]> {
  const res = await fetch('https://jsonplaceholder.typicode.com/todos');
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = (await res.json()) as Todo[];
  return data;
}