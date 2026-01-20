"use client";

import Image from "next/image";

import { logoImg, logoDarkImg } from "@/constants/file-constants";
import { useTheme } from "@/contexts/theme-context";

const Logo = () => {
  const { theme } = useTheme();

  const currentTheme =
    theme === "system"
      ? typeof window !== "undefined" &&
        window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light"
      : theme;
  return (
    <div className="flex items-center w-full justify-center ">
      <Image
        src={currentTheme === "dark" ? logoDarkImg : logoImg}
        alt="Logo"
        width={240}
        height={240}
      />
    </div>
  );
};

export default Logo;
