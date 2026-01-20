"use client";

import Logo from "../ui/logo";

const AuthCard = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="rounded-lg  px-4 py-8 bg-background shadow-md w-100 xl:w-100">
      <div className="mb-6">
        <Logo />
      </div>
      {children}
    </div>
  );
};

export default AuthCard;
