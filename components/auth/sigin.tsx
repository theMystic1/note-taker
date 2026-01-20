"use client";

import { usePathname } from "next/navigation";
import AuthCard from "./auth-card";
import { FiEye, FiEyeOff } from "react-icons/fi";
import Link from "next/link";
import Button from "../ui/btn";
import { BsGoogle } from "react-icons/bs";

const AuthSignIn = () => {
  const pathname = usePathname();

  const isLogin = pathname.includes("/login");
  return (
    <AuthCard>
      <div className="col gap-5 w-full">
        <AuthHeader
          title={isLogin ? "Welcome to Note" : "Create your Account"}
          subtitle={
            isLogin
              ? " Please login to continue."
              : "Sign up to start organizing your notes and boost your productivity."
          }
        />
        <div className="col gap-4">
          {isLogin ? null : (
            <InputField label="Name">
              <input
                type="text"
                id="name"
                className="input-field"
                placeholder="John Doe"
              />
            </InputField>
          )}
          <InputField label="Email Address">
            <input
              type="email"
              id="email"
              className="input-field"
              placeholder="example@gmail.com"
            />
          </InputField>
          <InputField label="Password" className="" isLogin={isLogin}>
            <input
              type="password"
              id="password"
              className="input-field w-[90%]!"
              placeholder="••••••••"
            />

            <button className="w-10">
              <FiEye />
              {/* <FiEyeOff /> */}
            </button>
          </InputField>
          {isLogin ? null : (
            <InputField label="Confirm Password">
              <input
                type="password"
                id="confirm-password"
                className="input-field w-[90%]!"
                placeholder="••••••••"
              />

              <button className="w-10">
                <FiEye />
                {/* <FiEyeOff /> */}
              </button>
            </InputField>
          )}

          <Button variant="primary" className="mt-2">
            {isLogin ? "Sign In" : "Create Account"}
          </Button>

          <div className="border-t border-t-gray-300 col gap-2">
            <p className="text-xs text-center mt-4 text-gray-400">
              {isLogin ? "Or Log in with" : "Or Sign up with"}:
            </p>

            <Button variant="secondary" className="gap-4">
              <BsGoogle />

              <p className="font-normal">Google</p>
            </Button>
          </div>

          <div className="border-t border-t-gray-300 col gap-2">
            <span className="flex items-center justify-center gap-2 text-xs text-gray-500 mt-5">
              <p>
                {isLogin
                  ? "Don't have an account?"
                  : "Already have an account?"}
              </p>

              <Link
                href={isLogin ? "/signup" : "/login"}
                className="font-semibold"
              >
                {isLogin ? "Sign Up" : "Log In"}
              </Link>
            </span>
          </div>
        </div>
      </div>
    </AuthCard>
  );
};

export default AuthSignIn;

export const AuthHeader = ({
  title,
  subtitle,
}: {
  title: string;
  subtitle: string;
}) => {
  return (
    <div className="mb-6 text-center">
      <h1 className="text-2xl font-semibold">{title}</h1>
      <p className="text-xs text-gray-500">{subtitle}</p>
    </div>
  );
};

export const InputField = ({
  label,
  children,
  className,
  isLogin,
}: {
  label: string;
  children?: React.ReactNode;
  className?: string;
  isLogin?: boolean;
}) => {
  return (
    <div className={`col gap-1 ${className}`}>
      <div className="flex items-center justify-between">
        <label htmlFor={label} className="text-sm font-semibold">
          {label}
        </label>

        {isLogin ? (
          <Link
            href="/forgotPassword"
            className="text-xs text-gray-500 underline"
          >
            Forgot
          </Link>
        ) : null}
      </div>
      <div className="input-container">{children}</div>
    </div>
  );
};
