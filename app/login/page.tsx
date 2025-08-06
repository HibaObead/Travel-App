// 

'use client';

import React, { useState } from "react";

const LoginForm: React.FC = () => {
    const [isLoginMode, setIsLoginMode] = useState<boolean>(true);

    const handleToggleMode = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();
        setIsLoginMode((prev) => !prev);
    };

    return (
        <div className="flex items-center justify-center min-h-screen">
            <div className="w-full max-w-lg bg-white p-10 rounded-xl shadow-lg border border-black/80">
                {/* ... كل المحتوى كما هو ... */}
                {/* Header Titles */}
                <div className="flex justify-center mb-4">
                    <h2 className="text-3xl font-semibold text-center">
                        {isLoginMode ? "Login" : "Sign Up"}
                    </h2>
                </div>

                {/* Tab Controls */}
                <div className="relative flex h-12 mb-6 border border-gray-300 rounded-full overflow-hidden">
                    <button
                        type="button"
                        className={`w-1/2 text-lg font-medium transition-all z-10 ${isLoginMode ? "text-white" : "text-black"}`}
                        onClick={() => setIsLoginMode(true)}
                    >
                        Login
                    </button>
                    <button
                        type="button"
                        className={`w-1/2 text-lg font-medium transition-all z-10 ${!isLoginMode ? "text-white" : "text-black"}`}
                        onClick={() => setIsLoginMode(false)}
                    >
                        Signup
                    </button>
                    <div
                        className={`absolute top-0 h-full w-1/2 rounded-full bg-gradient-to-r from-green-700 via-green-400 to-green-300 transition-all ${isLoginMode ? "left-0" : "left-1/2"}`}
                    ></div>
                </div>

                {/* Form Section */}
                <form className="space-y-4">
                    {!isLoginMode && (
                        <input
                            type="text"
                            placeholder="Name"
                            required
                            className="w-full p-3 border-b-2 border-gray-300 outline-none focus:border-cyan-500 placeholder-gray-400"
                        />
                    )}

                    <input
                        type="email"
                        placeholder="Email Address"
                        required
                        className="w-full p-3 border-b-2 border-gray-300 outline-none focus:border-cyan-500 placeholder-gray-400"
                    />
                    <input
                        type="password"
                        placeholder="Password"
                        required
                        className="w-full p-3 border-b-2 border-gray-300 outline-none focus:border-cyan-500 placeholder-gray-400"
                    />

                    {!isLoginMode && (
                        <input
                            type="password"
                            placeholder="Confirm Password"
                            required
                            className="w-full p-3 border-b-2 border-gray-300 outline-none focus:border-cyan-500 placeholder-gray-400"
                        />
                    )}

                    {isLoginMode && (
                        <div className="text-right">
                            <a href="#" className="text-cyan-600 hover:underline">
                                Forgot password?
                            </a>
                        </div>
                    )}

                    <button
                        type="submit"
                        className="w-full p-3 bg-gradient-to-r from-green-700 via-green-400 to-green-300 text-white rounded-full text-lg font-medium hover:opacity-90 transition"
                    >
                        {isLoginMode ? "Login" : "Signup"}
                    </button>

                    <p className="text-center text-gray-600">
                        {isLoginMode
                            ? "Don't have an account?"
                            : "Already have an account?"}{" "}
                        <a
                            href="#"
                            onClick={handleToggleMode}
                            className="text-cyan-600 hover:underline"
                        >
                            {isLoginMode ? "Signup now" : "Login"}
                        </a>
                    </p>
                </form>
            </div>
        </div>
    );
};

export default LoginForm;
