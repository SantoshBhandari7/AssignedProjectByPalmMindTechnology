import { useEffect, useRef } from "react";
import type { Message, User } from "../types";

interface Props {
  messages: Message[];
  currentUser: User;
}

const MessageList = ({ messages, currentUser }: Props) => {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="flex-1 space-y-4 overflow-y-auto bg-slate-50 p-5">
      {messages.length === 0 ? (
        <div className="flex h-full items-center justify-center text-slate-400">
          No messages yet. Start the conversation!
        </div>
      ) : (
        messages.map((message) => {
          const senderId = message.sender?._id ?? message.sender?.id;
          const isMine = senderId === currentUser.id;

          return (
            <div
              key={message._id}
              className={`flex ${isMine ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[75%] rounded-2xl px-4 py-3 shadow-sm ${
                  isMine
                    ? "rounded-br-none bg-blue-600 text-white"
                    : "rounded-bl-none bg-white text-slate-800"
                }`}
              >
                {!isMine && (
                  <p className="mb-1 text-xs font-bold text-blue-600">
                    {message.sender?.name || "Unknown User"}
                  </p>
                )}
                <p className="break-words">{message.message}</p>
                <p
                  className={`mt-2 text-right text-xs ${
                    isMine ? "text-blue-100" : "text-slate-400"
                  }`}
                >
                  {new Date(message.createdAt).toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </p>
              </div>
            </div>
          );
        })
      )}
      <div ref={bottomRef} />
    </div>
  );
};

export default MessageList;