"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { Sparkles, Mail, Lock, ArrowRight, Github, Chrome } from "lucide-react";

export default function LoginPage() {
    const { login } = useAuth();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        setIsLoading(true);
        try {
            await login(email, password);
        } catch (err: any) {
            setError(err.message || "Failed to login");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-zinc-950 flex flex-col items-center justify-center p-6 selection:bg-violet-500/30">
            {/* Logo */}
            {/* <div className="mb-10 flex flex-col items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center shadow-2xl shadow-violet-500/20">
                    <Sparkles className="w-6 h-6 text-white" />
                </div>
                <h1 className="text-xl font-bold text-white tracking-tight">PageCraft</h1>
            </div> */}

            {/* Login Card */}
            <div className="w-full max-w-[400px] bg-zinc-900/50 border border-zinc-800 rounded-[32px] p-8 md:p-10 backdrop-blur-xl">
                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-white mb-2">Welcome back</h2>
                    <p className="text-zinc-500 text-sm font-medium">Log in to your account to continue building.</p>
                </div>

                {error && (
                    <div className="mb-6 p-4 bg-rose-500/10 border border-rose-500/20 rounded-2xl text-rose-400 text-xs font-semibold">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest ml-1">Email Address</label>
                        <div className="relative group">
                            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-600 transition-colors" size={18} />
                            <input
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="name@email.com"
                                className="w-full bg-zinc-800/50 border border-zinc-800 rounded-2xl pl-12 pr-5 py-3.5 text-white placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-violet-500/40 focus:border-violet-500/50 transition-all text-sm"
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest ml-1">Password</label>
                        <div className="relative group">
                            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-600 transition-colors" size={18} />
                            <input
                                type="password"
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="••••••••"
                                className="w-full bg-zinc-800/50 border border-zinc-800 rounded-2xl pl-12 pr-5 py-3.5 text-white placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-violet-500/40 focus:border-violet-500/50 transition-all text-sm"
                            />
                        </div>
                    </div>

                    <div className="flex items-center justify-between px-1 text-xs">
                        <label className="flex items-center gap-2 text-zinc-500 cursor-pointer hover:text-zinc-300">
                            <input type="checkbox" className="w-4 h-4 rounded border-zinc-800 bg-zinc-900 text-violet-600" />
                            Keep me logged in
                        </label>
                        <a href="#" className="font-bold text-violet-400 hover:text-violet-300">Forgot?</a>
                    </div>

                    <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full py-3.5 bg-violet-600 hover:bg-violet-500 disabled:opacity-50 text-white rounded-2xl font-bold transition-all shadow-lg shadow-violet-600/20 active:scale-[0.98] flex items-center justify-center gap-2 text-sm mt-2"
                    >
                        {isLoading ? (
                            <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                        ) : (
                            <>
                                Sign In
                                <ArrowRight size={16} />
                            </>
                        )}
                    </button>
                </form>

                <div className="relative my-8 text-center">
                    <span className="text-[10px] uppercase tracking-[0.2em] font-black text-zinc-700">Or continue with</span>
                </div>

                <div className="grid grid-cols-2 gap-3">
                    <button className="flex items-center justify-center gap-2 py-3 bg-zinc-800/50 border border-zinc-800 rounded-2xl hover:bg-zinc-800 transition-all text-white text-xs font-bold font-sans">
                        <Chrome className="w-4 h-4" />
                        Google
                    </button>
                    <button className="flex items-center justify-center gap-2 py-3 bg-zinc-800/50 border border-zinc-800 rounded-2xl hover:bg-zinc-800 transition-all text-white text-xs font-bold font-sans">
                        <Github className="w-4 h-4" />
                        GitHub
                    </button>
                </div>
            </div>

            <p className="mt-8 text-zinc-500 text-sm font-medium">
                Don't have an account?
                <Link href="/register" className="text-violet-400 font-bold hover:text-violet-300 ml-2">
                    Register now
                </Link>
            </p>
        </div>
    );
}
