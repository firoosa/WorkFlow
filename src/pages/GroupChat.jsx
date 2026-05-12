import { useState, useEffect, useRef } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Sidebar from "../components/layout/Sidebar";
import { ArrowLeft, Send, Users, Plus } from "lucide-react";

export default function GroupChat() {
  const { groupId } = useParams();
  const navigate = useNavigate();
  const currentUser = JSON.parse(localStorage.getItem("workflow_user")) || null;
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const getGroup = () => {
    const all = JSON.parse(localStorage.getItem("workflow_groups")) || [];
    return all.find((g) => g.id === Number(groupId)) || null;
  };

  const getMessages = () => {
    const all = JSON.parse(localStorage.getItem("workflow_group_messages")) || {};
    return all[`group_${groupId}`] || [];
  };

  const saveMessages = (msgs) => {
    const all = JSON.parse(localStorage.getItem("workflow_group_messages")) || {};
    all[`group_${groupId}`] = msgs;
    localStorage.setItem("workflow_group_messages", JSON.stringify(all));
  };

  const [group, setGroup] = useState(getGroup);
  const [messages, setMessages] = useState(getMessages);
  const [text, setText] = useState("");

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = () => {
    if (!text.trim()) return;
    const newMsg = {
      id: Date.now(),
      senderId: currentUser.id,
      senderName: currentUser.name,
      text: text.trim(),
      sentAt: new Date().toISOString(),
    };
    const updated = [...messages, newMsg];
    setMessages(updated);
    saveMessages(updated);
    setText("");
    inputRef.current?.focus();
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const formatTime = (iso) => {
    const d = new Date(iso);
    return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };

  const formatDate = (iso) => {
    const d = new Date(iso);
    const today = new Date();
    const yesterday = new Date();
    yesterday.setDate(today.getDate() - 1);
    if (d.toDateString() === today.toDateString()) return "Today";
    if (d.toDateString() === yesterday.toDateString()) return "Yesterday";
    return d.toLocaleDateString([], { month: "short", day: "numeric" });
  };

  // group messages by date
  const groupedMessages = messages.reduce((acc, msg) => {
    const date = formatDate(msg.sentAt);
    if (!acc[date]) acc[date] = [];
    acc[date].push(msg);
    return acc;
  }, {});

  if (!group) {
    return (
      <Sidebar>
        <div className="flex flex-col items-center justify-center h-[60vh] gap-4">
          <p className="text-gray-500">Group not found.</p>
          <button
            onClick={() => navigate("/groups")}
            className="h-11 px-6 rounded-xl bg-[#17357b] text-white font-semibold text-sm"
          >
            Back to Groups
          </button>
        </div>
      </Sidebar>
    );
  }

  return (
    <Sidebar>
      {/* Full height chat layout */}
      <div className="flex flex-col h-[calc(100vh-4rem-5rem)] md:h-[calc(100vh-4rem-2rem)] lg:h-[calc(100vh-4rem)]">

        {/* CHAT HEADER */}
        <div className="bg-white border-b border-gray-100 px-4 py-3 flex items-center gap-3 shrink-0">
          <button
            onClick={() => navigate("/groups")}
            className="w-9 h-9 min-w-[36px] rounded-xl bg-gray-100 flex items-center justify-center text-gray-600 active:bg-gray-200 transition"
          >
            <ArrowLeft size={17} />
          </button>

          <div className="w-10 h-10 min-w-[40px] rounded-xl bg-[#eef2ff] flex items-center justify-center text-[#4f46e5] font-bold text-[15px]">
            {group.name?.charAt(0)?.toUpperCase()}
          </div>

          <div className="min-w-0 flex-1">
            <h2 className="font-semibold text-gray-800 text-[15px] truncate">{group.name}</h2>
            <div className="flex items-center gap-1 text-[12px] text-gray-400">
              <Users size={11} />
              {group.members.length} member{group.members.length !== 1 ? "s" : ""}
            </div>
          </div>
        </div>

        {/* MESSAGES AREA */}
        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4 bg-[#f4f6fb]">

          {messages.length === 0 && (
            <div className="flex flex-col items-center justify-center h-full text-center py-10">
              <div className="w-14 h-14 rounded-2xl bg-[#eef2ff] flex items-center justify-center text-[#4f46e5] mb-3">
                <Users size={24} />
              </div>
              <p className="text-gray-500 font-semibold text-[15px]">No messages yet</p>
              <p className="text-gray-400 text-sm mt-1">
                Be the first to say something in {group.name}!
              </p>
            </div>
          )}

          {Object.entries(groupedMessages).map(([date, msgs]) => (
            <div key={date}>

              {/* DATE SEPARATOR */}
              <div className="flex items-center gap-3 my-4">
                <div className="flex-1 h-px bg-gray-200" />
                <span className="text-[11px] font-semibold text-gray-400 px-3 py-1 bg-white rounded-full border border-gray-100">
                  {date}
                </span>
                <div className="flex-1 h-px bg-gray-200" />
              </div>

              {/* MESSAGES */}
              <div className="space-y-3">
                {msgs.map((msg, index) => {
                  const isMe = msg.senderId === currentUser?.id;
                  const prevMsg = msgs[index - 1];
                  const showName = !isMe && (!prevMsg || prevMsg.senderId !== msg.senderId);

                  return (
                    <div
                      key={msg.id}
                      className={`flex ${isMe ? "justify-end" : "justify-start"} gap-2`}
                    >
                      {/* AVATAR — other users */}
                      {!isMe && (
                        <div className="w-8 h-8 min-w-[32px] rounded-full bg-[#dbe7ff] flex items-center justify-center text-[#3553a4] font-semibold text-[12px] mt-auto">
                          {msg.senderName?.charAt(0)?.toUpperCase()}
                        </div>
                      )}

                      <div className={`max-w-[75%] sm:max-w-[60%] ${isMe ? "items-end" : "items-start"} flex flex-col`}>
                        {showName && (
                          <span className="text-[11px] font-semibold text-gray-400 ml-1 mb-1">
                            {msg.senderName}
                          </span>
                        )}

                        <div
                          className={`px-4 py-2.5 rounded-2xl text-[14px] leading-relaxed ${
                            isMe
                              ? "bg-[#17357b] text-white rounded-tr-sm"
                              : "bg-white text-gray-800 border border-gray-100 rounded-tl-sm shadow-sm"
                          }`}
                        >
                          {msg.text}
                        </div>

                        <span className={`text-[10px] text-gray-400 mt-1 ${isMe ? "mr-1" : "ml-1"}`}>
                          {formatTime(msg.sentAt)}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}

          <div ref={messagesEndRef} />
        </div>

        {/* INPUT AREA */}
        <div className="bg-white border-t border-gray-100 px-4 py-3 shrink-0">
          <div className="flex items-center gap-2">
            <button className="w-10 h-10 min-w-[40px] rounded-xl bg-gray-50 border border-gray-200 flex items-center justify-center text-gray-400 active:bg-gray-100 transition">
              <Plus size={18} />
            </button>

            <div className="flex-1 relative">
              <input
                ref={inputRef}
                type="text"
                value={text}
                onChange={(e) => setText(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={`Message ${group.name}...`}
                className="w-full h-11 px-4 rounded-xl bg-gray-50 border border-gray-200 outline-none focus:ring-2 focus:ring-indigo-200 text-[14px]"
              />
            </div>

            <button
              onClick={handleSend}
              disabled={!text.trim()}
              className="w-11 h-11 min-w-[44px] rounded-xl bg-[#17357b] flex items-center justify-center text-white active:bg-[#1e43a0] transition disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <Send size={17} />
            </button>
          </div>
        </div>

      </div>
    </Sidebar>
  );
}