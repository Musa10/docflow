// app/login/page.tsx (or your login component)
"use client";
import { useTranslations } from 'next-intl'
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function LoginPage() {
  
  // Function to handle the UAE Pass login click
  const handleUAEPassLogin = () => {
    // This redirects the user to your NestJS backend's UAE Pass initiation endpoint.
    // The backend will then redirect them to the official UAE Pass login page.
    window.location.href = 'http://localhost:8080/auth/uaepass'; // Use your backend URL
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 to-indigo-200">
      <div className="bg-white p-10 rounded-3xl shadow-xl w-full max-w-sm flex flex-col items-center">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">Welcome</h1>

        {/* Input field (Optional, you might not need this for UAE Pass) */}
        {/* <Input
          type="text"
          placeholder="Enter your ID"
          className="mb-6 w-full text-gray-700 placeholder-gray-400 focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 rounded-xl"
        /> */}

        {/* UAE Pass Login Button */}
        <Button
          onClick={handleUAEPassLogin} // Use the new handler
          className="flex items-center justify-center gap-3 w-full bg-black text-white rounded-xl py-3 hover:bg-gray-900 transition"
        >
          <img
            src="/images/AR_UAEPASS_Sign_in_Btn_Default_Black_Active.svg"
            alt="UAE Pass"
            className="h-6 w-6"
          />
          Login with UAE Pass
        </Button>

        <p className="text-sm text-gray-500 mt-6 text-center">
          By logging in, you agree to our <span className="text-indigo-600">Terms</span> and <span className="text-indigo-600">Privacy Policy</span>.
        </p>
      </div>
    </div>
  );
}