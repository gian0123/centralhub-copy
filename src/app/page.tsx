"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Mail, Lock, Eye, EyeOff, Loader2 } from "lucide-react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "outline";
}
const Button = ({
  children,
  className = "",
  variant = "default",
  ...props
}: ButtonProps) => {
  const base =
    "w-full h-10 rounded-lg text-sm font-medium flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none";
  const variants = {
    default:
      "bg-blue-600 text-white hover:bg-blue-700 focus-visible:ring-blue-600",
    outline:
      "border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 focus-visible:ring-gray-300",
  };
  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
};

const Input = ({
  Icon,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & {
  Icon?: React.ElementType;
}) => (
  <div className="relative">
    {Icon && (
      <Icon className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
    )}
    <input
      {...props}
      className="w-full h-10 pl-9 pr-3 rounded-md border border-gray-300 text-sm focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none"
    />
  </div>
);

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 1000));

    if (email === "admin@example.com" && password === "123") {
      router.push("/admin");
    } else if (email === "employee@example.com" && password === "123") {
      router.push("/employee");
      } else if (email === "employee@it.com" && password === "123") {
      router.push("/it_employee");
      } else if (email === "employee@hr.com" && password === "123") {
      router.push("/hr_employee");
    } else {
      setError(
        "Invalid credentials. Try admin@example.com / employee@example.com / employee@it.com / employee@hr.com"
      );
    }
    setIsLoading(false);
  };

  return (
    <div className="dark:bg-white">
      <div className="fixed top-10 left-10 z-10 flex items-center gap-2 text-xl font-bold text-gray-900">
        <div className="bg-blue-600 w-8 h-8 rounded-md flex items-center justify-center text-white">
          M
        </div>
        MGEN Hub
      </div>

      <div className="absolute inset-0 flex items-center justify-center bg-white dark:bg-white px-6 sm:px-10 lg:px-16">
        <div className="w-full max-w-md space-y-6">
          <div className="text-center">
            <h1 className="text-2xl font-semibold bg-gradient-to-r from-blue-600 to-blue-400 bg-clip-text text-transparent">
              Sign in to MGEN Hub
            </h1>
            <p className="text-sm text-gray-500 mt-1">
              Enter your credentials to access your portal
            </p>
          </div>

          {error && (
            <div className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-md p-2">
              {error}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1 text-gray-700">
                Email
              </label>
              <Input
                Icon={Mail}
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="block text-sm font-medium text-gray-700">
                  Password
                </label>
                <a href="#" className="text-xs text-blue-600 hover:underline">
                  Forgot password?
                </a>
              </div>

              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full h-10 pl-9 pr-10 rounded-md border border-gray-300 text-sm focus:ring-2 focus:ring-blue-600 outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            <Button type="submit" disabled={isLoading}>
              {isLoading ? (
                <>
                  <Loader2 className="animate-spin w-4 h-4 mr-2" /> Signing
                  in...
                </>
              ) : (
                "Sign In"
              )}
            </Button>
          </form>

          <div className="flex items-center gap-3 text-sm text-gray-400 my-6">
            <span className="flex-1 h-px bg-gray-200" />
            or continue with
            <span className="flex-1 h-px bg-gray-200" />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <Button variant="outline">Google</Button>
            <Button variant="outline">Microsoft</Button>
          </div>

          <p className="text-center text-sm text-gray-500 mt-3">
            Don&apos;t have an account?{" "}
            <a href="#" className="text-blue-600 hover:underline">
              Sign up
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
