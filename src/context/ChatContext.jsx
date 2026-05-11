import {
  createContext,
  useContext,
  useState,
} from "react";

import messagesData from "../data/messages";

const ChatContext = createContext();

export function ChatProvider({
  children,
}) {

  const [messages, setMessages] =
    useState(messagesData);

  const sendMessage = (message) => {
    setMessages((prev) => [
      ...prev,
      message,
    ]);
  };

  return (
    <ChatContext.Provider
      value={{
        messages,
        sendMessage,
      }}
    >
      {children}
    </ChatContext.Provider>
  );
}

export const useChat = () =>
  useContext(ChatContext);