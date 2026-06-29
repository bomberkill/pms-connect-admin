"use client";

import React from "react";
import { useLogin } from "@refinedev/core";
import { LoginForm, LoginFormInputs } from "@/components/login-form";

export const Login = () => {
    const { mutate: login, isLoading } = useLogin();

    const handleFormSubmit = async (data: LoginFormInputs) => {
        login({ email: data.email, password: data.password });
    };

    return (
        <div className="flex min-h-screen w-full items-center justify-center bg-slate-100 p-4 md:p-10">

            {/* Split Card Container */}
            <div className="w-full max-w-5xl rounded-3xl bg-white shadow-2xl shadow-slate-200 overflow-hidden grid lg:grid-cols-2 min-h-[600px]">

                {/* Left Side: Brand/Visual (Indigo) */}
                <div className="hidden lg:flex flex-col justify-between bg-primary p-12 text-primary-foreground relative">
                    {/* Background Texture (Abstract Circles) */}
                    <div className="absolute inset-0 opacity-10">
                        <div className="absolute top-[-20%] left-[-20%] w-[80%] h-[80%] rounded-full border-[2px] border-white/30"></div>
                        <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] rounded-full border-[2px] border-white/20"></div>
                        <div className="absolute top-[40%] right-[20%] w-[20px] h-[20px] rounded-full bg-white"></div>
                    </div>

                    {/* Logo */}
                    <div className="relative z-10 flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/20 backdrop-blur-sm">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="3"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="h-6 w-6 text-white"
                            >
                                <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                            </svg>
                        </div>
                        <span className="text-xl font-bold font-heading tracking-wide">PMS Connect</span>
                    </div>

                    {/* Value Prop Text */}
                    <div className="relative z-10 space-y-4">
                        <h2 className="text-4xl font-bold font-heading leading-tight">
                            Manage your practice with confidence.
                        </h2>
                        <p className="text-primary-foreground/80 text-lg max-w-md">
                            Secure, efficient, and designed for modern healthcare professionals.
                        </p>
                    </div>

                    {/* Footer/Copyright */}
                    <div className="relative z-10 text-xs text-primary-foreground/50">
                        &copy; 2024 PMS Connect. All rights reserved.
                    </div>
                </div>

                {/* Right Side: Form (White) */}
                <div className="flex flex-col justify-center p-8 md:p-16 lg:p-20 bg-white">
                    <div className="w-full max-w-sm mx-auto space-y-8">
                        {/* Mobile Logo (visible only on small screens) */}
                        <div className="lg:hidden flex justify-center mb-8">
                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-white">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2.5"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    className="h-7 w-7"
                                >
                                    <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                                </svg>
                            </div>
                        </div>

                        <LoginForm
                            onFormSubmit={handleFormSubmit}
                            isLoading={isLoading}
                        />

                        <div className="text-center text-sm text-slate-400">
                            <p>Having trouble signing in?</p>
                            <a href="#" className="font-semibold text-primary hover:underline">Contact Support</a>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};
