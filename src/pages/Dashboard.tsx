import { signOut } from "firebase/auth";
import { auth, db } from "../lib/firebase";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import {
  doc,
  getDoc,
  collection,
  query,
  where,
  onSnapshot,
  Timestamp,
} from "firebase/firestore";
import AddTransactionModal from "../components/AddTransactionModal";

interface UserProfile {
  email: string;
  createdAt: Timestamp;
}

interface Transaction {
  id: string;
  uid: string;
  type: "income" | "expense";
  amount: number;
  category: string;
  createdAt: Timestamp;
}

function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);

  // ===============================
  // 🔹 CALCULATIONS
  // ===============================
  const totalIncome = transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + Number(t.amount), 0);

  const totalExpenses = transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + Number(t.amount), 0);

  const balance = totalIncome - totalExpenses;

  // ===============================
  // 🔹 FETCH PROFILE
  // ===============================
  useEffect(() => {
    if (!user) return;

    const fetchProfile = async () => {
      const docRef = doc(db, "users", user.uid);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        setProfile(docSnap.data() as UserProfile);
      }
    };

    fetchProfile();
  }, [user]);

  // ===============================
  // 🔹 REALTIME TRANSACTIONS
  // ===============================
  useEffect(() => {
    if (!user) return;

    const q = query(
      collection(db, "transaction"), // ✅ FIXED HERE
      where("uid", "==", user.uid)
    );

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const txs: Transaction[] = snapshot.docs.map((doc) => {
          const data = doc.data();

          return {
            id: doc.id,
            uid: data.uid,
            type: data.type,
            amount: Number(data.amount),
            category: data.category,
            createdAt: data.createdAt,
          };
        });

        setTransactions(txs);
        setLoading(false);
      },
      (error) => {
        console.error("Firestore read error:", error);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, [user]);

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/login");
  };

  if (!user) return null;

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white p-8">
      <div className="max-w-4xl mx-auto">

        {/* Header */}
        <div className="flex justify-between items-center mb-10">
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <button
            onClick={handleLogout}
            className="bg-red-600 px-4 py-2 rounded-lg hover:bg-red-500 transition"
          >
            Logout
          </button>
        </div>

        {/* Add Button */}
        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-blue-600 px-4 py-2 rounded-lg hover:bg-blue-500 transition"
        >
          + Add Transaction
        </button>

        {/* Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-8">
          <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
            <p className="text-slate-400">Total Balance</p>
            <p className="text-2xl font-bold">${balance}</p>
          </div>

          <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
            <p className="text-slate-400">Total Income</p>
            <p className="text-2xl font-bold text-green-400">
              ${totalIncome}
            </p>
          </div>

          <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
            <p className="text-slate-400">Total Expenses</p>
            <p className="text-2xl font-bold text-red-400">
              ${totalExpenses}
            </p>
          </div>
        </div>

        {/* Transactions */}
        <div className="space-y-4">
          {transactions.length === 0 && (
            <p className="text-slate-400">No transactions yet.</p>
          )}

          {transactions.map((t) => (
            <div
              key={t.id}
              className="bg-white/5 p-4 rounded-xl border border-white/10 flex justify-between"
            >
              <div>
                <p className="font-semibold">{t.category}</p>
                <p className="text-sm text-slate-400">
                  {t.createdAt?.toDate().toDateString()}
                </p>
              </div>

              <p
                className={`font-bold ${
                  t.type === "income" ? "text-green-400" : "text-red-400"
                }`}
              >
                {t.type === "income" ? "+" : "-"}${t.amount}
              </p>
            </div>
          ))}
        </div>
      </div>

      <AddTransactionModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
}

export default Dashboard;
