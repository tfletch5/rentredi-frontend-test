import { useState, useCallback } from "react";
import ReactConfetti from "react-confetti";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import UserForm from "./components/UserForm";
import UserList from "./components/UserList";
import type { User } from "./types/user";

function App() {
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [showConfetti, setShowConfetti] = useState(false);

  const triggerConfetti = useCallback(() => {
    setShowConfetti(true);
    setTimeout(() => setShowConfetti(false), 4000);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      {showConfetti && (
        <ReactConfetti
          recycle={false}
          numberOfPieces={300}
          style={{ position: "fixed", top: 0, left: 0, zIndex: 9999 }}
        />
      )}

      <ToastContainer position="bottom-right" autoClose={3000} />

      <header className="bg-white border-b border-gray-200 px-6 py-4 shadow-sm">
        <h1 className="text-xl font-bold text-indigo-600 tracking-tight">
          RentRedi — Users
        </h1>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8 space-y-6">
        <UserForm
          editingUser={editingUser}
          onCancel={() => setEditingUser(null)}
          onSuccess={triggerConfetti}
        />
        <UserList
          onEdit={(user) => setEditingUser(user)}
          onSuccess={triggerConfetti}
        />
      </main>
    </div>
  );
}

export default App;
