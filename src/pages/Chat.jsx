// import { useState } from "react";
// import { tasksData, messagesData } from "../data/dummyData";

// export default function Chat() {
//   const [tasks, setTasks] = useState(tasksData);
//   const [messages, setMessages] = useState(messagesData);
//   const [filter, setFilter] = useState("all");
//   const [input, setInput] = useState("");

//   const filteredTasks =
//     filter === "all"
//       ? tasks
//       : tasks.filter((t) => t.status === filter);

//   const sendMessage = () => {
//     if (!input) return;

//     setMessages([
//       ...messages,
//       { id: Date.now(), user: "You", text: input },
//     ]);

//     setInput("");
//   };

//   return (
//     <div className="p-4 bg-slate-900 min-h-screen text-white">

//       <h1 className="text-xl mb-3">Development Team</h1>

//       {/* Tabs */}
//       <div className="flex gap-4 mb-4">
//         <button onClick={() => setFilter("all")}>All</button>
//         <button onClick={() => setFilter("pending")}>Pending</button>
//         <button onClick={() => setFilter("completed")}>Completed</button>
//       </div>

//       {/* Tasks */}
//       <div className="bg-slate-800 p-3 rounded mb-4">
//         {filteredTasks.map((task) => (
//           <p key={task.id}>
//             {task.title} - {task.status}
//           </p>
//         ))}
//       </div>

//       {/* Chat Messages */}
//       <div className="bg-slate-800 p-3 rounded h-40 mb-4 overflow-y-auto">
//         {messages.map((msg) => (
//           <p key={msg.id}>
//             <b>{msg.user}:</b> {msg.text}
//           </p>
//         ))}
//       </div>

//       {/* Input */}
//       <div className="flex gap-2">
//         <input
//           value={input}
//           onChange={(e) => setInput(e.target.value)}
//           className="w-full p-2 rounded text-black"
//           placeholder="Type message..."
//         />
//         <button
//           onClick={sendMessage}
//           className="bg-blue-600 px-4 rounded"
//         >
//           Send
//         </button>
//       </div>

//       {/* Report */}
//       <div className="bg-slate-800 p-3 rounded mt-4">
//         <p>Total Tasks: {tasks.length}</p>
//         <p>
//           Completed: {tasks.filter(t => t.status === "completed").length}
//         </p>
//         <p>
//           Pending: {tasks.filter(t => t.status === "pending").length}
//         </p>
//       </div>
//     </div>
//   );
// }

import Sidebar from "../components/layout/Sidebar";

export default function Chat() {
  return (
    <Sidebar>
      <div className="p-6">
        <h1 className="text-3xl font-bold">
          Chat Page
        </h1>
      </div>
    </Sidebar>
  );
}