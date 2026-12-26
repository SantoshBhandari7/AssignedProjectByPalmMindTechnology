import { useEffect, useRef, useState } from "react";
import type { Socket } from "socket.io-client";
import Navbar from "../components/Navbar";
import MessageList from "../components/MessageList";
import ChatInput from "../components/ChatInput";
import { useAuth } from "../context/AuthContext";
import { apiRequest } from "../services/api";
import { createSocket } from "../services/socket";
import type { ChatStats, Message, User } from "../types";

const Chat = () => {
  const { user, token } = useAuth();
  const socketRef = useRef<Socket | null>(null);
  const messageIdsRef = useRef<Set<string>>(new Set());
  const [messages, setMessages] = useState<Message[]>([]);
  const [stats, setStats] = useState<ChatStats>({
    totalUsers: 0,
    totalMessages: 0,
  });
  const [users, setUsers] = useState<User[]>([]);
  const [notification, setNotification] = useState("");
  const [connected, setConnected] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!token) return;

    const fetchDashboardData = async () => {
      try {
        const statsData = await apiRequest<ChatStats>(
          "/chat/stats",
          "GET",
          undefined,
          token,
        );
        setStats((previous) => ({
          ...previous,
          totalUsers: statsData.totalUsers,
        }));

        if (user?.role === "ADMIN") {
          const userData = await apiRequest<User[]>(
            "/users",
            "GET",
            undefined,
            token,
          );
          setUsers(
            userData.map((item) => ({
              ...item,
              id: item.id || item._id || "",
            })),
          );
        }
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Unable to load dashboard",
        );
      }
    };

    void fetchDashboardData();
  }, [token, user?.role]);

  useEffect(() => {
    if (!token) return;

    const socket = createSocket(token);
    socketRef.current = socket;

    socket.on("connect", () => {
      setConnected(true);
      setError("");
    });

    socket.on("disconnect", () => setConnected(false));

    socket.on("connect_error", (err) => {
      setConnected(false);
      setError(err.message);
    });

    // socket.on("chat:history", (history: Message[]) => {
    //   setMessages(history);
    // });

    socket.on("chat:history", (history: Message[]) => {
      setMessages(history);

      messageIdsRef.current = new Set(history.map((message) => message._id));

      setStats((previous) => ({
        ...previous,
        totalMessages: history.length,
      }));
    });

    socket.on("chat:message", (newMessage: Message) => {
      // Prevent duplicate messages
      if (messageIdsRef.current.has(newMessage._id)) {
        return;
      }

      messageIdsRef.current.add(newMessage._id);

      // Add new message
      setMessages((previous) => [...previous, newMessage]);

      // Increase total message count
      setStats((previous) => ({
        ...previous,
        totalMessages: previous.totalMessages + 1,
      }));
    });

    socket.on("user:join", (joinedUser: { name?: string }) => {
      setNotification(`${joinedUser.name || "A user"} joined the chat`);
      window.setTimeout(() => setNotification(""), 4000);
    });

    return () => {
      socket.removeAllListeners();
      socket.disconnect();
      socketRef.current = null;
    };
  }, [token]);

  const handleSendMessage = (message: string) => {
    if (!socketRef.current?.connected) {
      setError("You are not connected to the chat server.");
      return;
    }
    setError("");
    socketRef.current.emit("chat:message", message);
  };

  const handleDeleteUser = async (id: string) => {
    if (
      !window.confirm("Are you sure you want to delete this user?") ||
      !token
    ) {
      return;
    }

    try {
      await apiRequest(`/users/${id}`, "DELETE", undefined, token);
      setUsers((previous) => previous.filter((item) => item.id !== id));
      setStats((previous) => ({
        ...previous,
        totalUsers: Math.max(0, previous.totalUsers - 1),
      }));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to delete user");
    }
  };

  if (!user) return null;

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="mx-auto w-full max-w-7xl flex-1 p-4 md:p-6">
        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="rounded-xl bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">Total Users</p>
            <h2 className="mt-2 text-3xl font-bold text-blue-600">
              {stats.totalUsers}
            </h2>
          </div>
          <div className="rounded-xl bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">Total Messages</p>
            <h2 className="mt-2 text-3xl font-bold text-green-600">
              {stats.totalMessages}
            </h2>
          </div>
        </div>

        <div className="mb-4 flex items-center justify-between rounded-lg bg-white p-4 shadow-sm">
          <div>
            <h2 className="font-bold text-slate-800">General Chat Room</h2>
            <p className="text-sm text-slate-500">Welcome, {user.name}</p>
          </div>
          <span
            className={`rounded-full px-3 py-1 text-xs font-semibold ${
              connected
                ? "bg-green-100 text-green-700"
                : "bg-red-100 text-red-700"
            }`}
          >
            {connected ? "Connected" : "Disconnected"}
          </span>
        </div>

        {notification && (
          <div className="mb-3 rounded-lg bg-blue-100 p-3 text-center text-sm text-blue-700">
            {notification}
          </div>
        )}
        {error && (
          <div
            role="alert"
            className="mb-3 rounded-lg bg-red-100 p-3 text-sm text-red-700"
          >
            {error}
          </div>
        )}

        <div className="flex h-150 flex-col overflow-hidden rounded-xl border bg-white shadow-sm">
          <div className="bg-slate-800 p-4 text-white">
            <h2 className="font-semibold">Live Messages</h2>
            <p className="text-xs text-slate-300">
              Messages are saved in MongoDB
            </p>
          </div>
          <MessageList messages={messages} currentUser={user} />
          <ChatInput onSend={handleSendMessage} disabled={!connected} />
        </div>

        {user.role === "ADMIN" && (
          <section className="mt-8 rounded-xl bg-white p-5 shadow-sm">
            <h2 className="mb-4 text-xl font-bold text-slate-800">
              User Management
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b bg-slate-50">
                  <tr>
                    <th className="p-3">Name</th>
                    <th className="p-3">Email</th>
                    <th className="p-3">Role</th>
                    <th className="p-3">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((item) => (
                    <tr key={item.id} className="border-b last:border-0">
                      <td className="p-3">{item.name}</td>
                      <td className="p-3">{item.email}</td>
                      <td className="p-3">{item.role}</td>
                      <td className="p-3">
                        {item.id !== user.id && (
                          <button
                            onClick={() => void handleDeleteUser(item.id)}
                            className="rounded-md bg-red-100 px-3 py-2 text-red-600 hover:bg-red-200"
                          >
                            Delete
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                  {users.length === 0 && (
                    <tr>
                      <td
                        colSpan={4}
                        className="p-5 text-center text-slate-400"
                      >
                        No users found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>
        )}
      </main>
    </div>
  );
};

export default Chat;
