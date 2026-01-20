"use client";

import { useRouter } from "next/navigation";
import Button from "../ui/btn";
import AuthCard from "./auth-card";
import { AuthHeader, InputField } from "./sigin";

const ForgotPassword = () => {
  const router = useRouter();
  return (
    <AuthCard>
      <AuthHeader
        title="Forgotten your password?"
        subtitle="Enter your email below, and we’ll send you a link to reset it."
      />
      <div className="col gap-4">
        <InputField label="Email Address">
          <input
            type="email"
            id="email"
            className="input-field"
            placeholder="example@gmail.com"
          />
        </InputField>

        <Button
          variant="primary"
          className="mt-2"
          onClick={() => router.push("/resetPassword")}
        >
          Send Reset Link
        </Button>
      </div>
    </AuthCard>
  );
};

export default ForgotPassword;
