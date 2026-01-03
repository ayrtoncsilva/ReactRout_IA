import TasksList from "~/features/tasks/task-list";

export const handle = {
  title: "Tarefas",
}


export async function loader() {

  return {};
}

export default function () {
  return <TasksList />;
}