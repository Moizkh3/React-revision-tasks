import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";

const AuthForm = () => {
    const { login } = useAuth();
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showValidation, setShowValidation] = useState(false);

    const hasUppercase = /[A-Z]/.test(password);
    const hasNumber = /\d/.test(password);
    const hasLength = password.length >= 8;

    const allValid = hasUppercase && hasNumber && hasLength;

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!allValid) return;

        login({ name, email });
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-[500px] bg-slate-50 py-12 px-4 rounded-3xl border border-slate-100">
            <div className="w-full max-w-sm">
                <div className="text-center mb-8">
                    <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Access Dashboard</h2>
                    <p className="mt-1 text-slate-500 text-sm">Please register to see the analytics</p>
                </div>

                <form
                    onSubmit={handleSubmit}
                    className="bg-white p-8 rounded-2xl shadow-xl border border-slate-100 flex flex-col gap-5"
                >
                    <div className="space-y-4">
                        <div>
                            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 ml-1">Your Name</label>
                            <input
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="e.g. John Doe"
                                className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-100 focus:border-indigo-500 focus:bg-white outline-none transition-all text-sm font-medium"
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 ml-1">Email Address</label>
                            <input
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="name@work.com"
                                className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-100 focus:border-indigo-500 focus:bg-white outline-none transition-all text-sm font-medium"
                                type="email"
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 ml-1">Secure Password</label>
                            <input
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                onFocus={() => setShowValidation(true)}
                                placeholder="••••••••"
                                className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-100 focus:border-indigo-500 focus:bg-white outline-none transition-all text-sm font-medium"
                                type="password"
                                required
                            />

                            {showValidation && (
                                <div className="mt-3 p-3 bg-slate-50 rounded-xl border border-slate-100 space-y-1 text-[11px] font-bold text-slate-400">
                                    <div className="flex items-center gap-1.5">
                                        <span className={hasLength ? "text-emerald-500" : "text-slate-200"}>●</span>
                                        <span className={hasLength ? "text-emerald-700" : ""}>Min. 8 characters</span>
                                    </div>
                                    <div className="flex items-center gap-1.5">
                                        <span className={hasUppercase ? "text-emerald-500" : "text-slate-200"}>●</span>
                                        <span className={hasUppercase ? "text-emerald-700" : ""}>One uppercase</span>
                                    </div>
                                    <div className="flex items-center gap-1.5">
                                        <span className={hasNumber ? "text-emerald-500" : "text-slate-200"}>●</span>
                                        <span className={hasNumber ? "text-emerald-700" : ""}>One number</span>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    <button
                        disabled={!allValid}
                        className={`w-full py-3 rounded-xl text-white font-bold text-sm shadow-md transition-all active:scale-[0.98]
                            ${allValid ? "bg-slate-900 hover:bg-black shadow-slate-200" : "bg-slate-200 text-slate-400 cursor-not-allowed"}
                        `}
                    >
                        Create My Account
                    </button>
                </form>
            </div>
        </div>
    );
}

export default AuthForm;
