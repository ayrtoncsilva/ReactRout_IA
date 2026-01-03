import ChatPage from "~/routes/chat";
import { TaskContent } from "~/features/tasks/task-content";

export default function TaskChatbot() {
  return <div className="p-6 grid grid-cols-2 gap-6">
    <ChatPage/>
    <TaskContent/>
  </div>
}