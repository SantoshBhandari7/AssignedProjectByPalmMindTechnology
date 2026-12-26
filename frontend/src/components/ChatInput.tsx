import { useState, type FormEvent } from "react";

interface Props {
  onSend: (message: string) => void;
  disabled?: boolean;
}

const ChatInput = ({ onSend, disabled = false }: Props) => {
  const [message, setMessage] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const value = message.trim();
    if (!value || disabled) return;
    onSend(value);
    setMessage("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-3 border-t bg-white p-4">
      <input
        value={message}
        onChange={(event) => setMessage(event.target.value)}
        placeholder="Type your message..."
        maxLength={2000}
        className="min-w-0 flex-1 rounded-full border px-5 py-3 outline-none focus:border-blue-500"
      />
      <button
        type="submit"
        disabled={disabled || !message.trim()}
        className="rounded-full bg-blue-600 px-6 font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
      >
        Send
      </button>
    </form>
  );
};

export default ChatInput;