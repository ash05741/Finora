import { useState } from "react";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "../lib/firebase";
import { useAuth } from "../context/AuthContext";

interface Props {
    isOpen: boolean;
    onClose: () => void;
}

function AddTransactionModal ({isOpen, onClose}: Props) {
    const { user } = useAuth();

    const [amount, setAmount] = useState("");
    const [type, setType] = useState("income");
    const [category, setCategory] = useState("");
    const [loading, setLoading] = useState(false);

    if (!isOpen) return null;

    const handleSubmit = async (e:React.FormEvent) => {
        e.preventDefault()

        if (!user) return;

        try {
            setLoading(true);

            await addDoc(collection(db, "transaction"), {
                uid: user.uid,
                amount: Number(amount),
                type,
                category,
                createdAt: serverTimestamp(),
            })

            setAmount("");
                setCategory("");
                setType("income");
                onClose();
                } catch (error) {
                console.error("Error adding transaction:", error);
                } finally {
                setLoading(false);
                }
            };
      
  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
      <div className="bg-slate-900 p-6 rounded-2xl w-full max-w-md border border-white/10">
        <h2 className="text-xl font-semibold mb-4">Add Transaction</h2>

        <form onSubmit={handleSubmit} className="space-y-4">

          <input
            type="number"
            placeholder="Amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-full p-3 rounded-lg bg-slate-800 border border-white/10"
            required
          />

          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="w-full p-3 rounded-lg bg-slate-800 border border-white/10"
          >
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>

          <input
            type="text"
            placeholder="Category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full p-3 rounded-lg bg-slate-800 border border-white/10"
            required
          />

          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-slate-700 rounded-lg"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading}
              className="px-4 py-2 bg-blue-600 rounded-lg hover:bg-blue-500"
            >
              {loading ? "Saving..." : "Save"}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}

export default AddTransactionModal;