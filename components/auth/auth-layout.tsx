"use client";

import { useTheme } from "@/contexts/theme-context";
import { ThemeToggle } from "../ThemeToggle";

const AuthLayout = ({ children }: { children: React.ReactNode }) => {
  const { theme } = useTheme();

  // const currentTheme =
  //   theme === "system"
  //     ? typeof window !== "undefined" &&
  //       window.matchMedia("(prefers-color-scheme: dark)").matches
  //       ? "dark"
  //       : "light"
  //     : theme;

  console.log("Auth theme", theme);
  return (
    <div
      className={`flex min-h-screen flex-col items-center justify-center  px-4 bg-auth-background`}
    >
      <ThemeToggle />
      <div className="w-full max-w-md flex items-center justify-center">
        {children}
      </div>
    </div>
  );
};

export default AuthLayout;
