import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <nav className="flex items-center justify-between bg-slate-900 px-5 py-4 text-white shadow">
      <h1 className="text-xl font-bold">Real-Time Chat</h1>
      <div className="flex items-center gap-4">
        <div className="text-right">
          <p className="font-semibold">{user?.name}</p>
          <p className="text-xs text-slate-300">{user?.role}</p>
        </div>
        <button
          onClick={logout}
          className="rounded-lg bg-red-500 px-4 py-2 text-sm hover:bg-red-600"
        >
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;