import { FiEye } from "react-icons/fi";
import Button from "../ui/btn";
import AuthCard from "./auth-card";
import { AuthHeader, InputField } from "./sigin";

const ResetPassword = () => {
  return (
    <AuthCard>
      <AuthHeader
        title="Reset Your Password"
        subtitle="Choose a new password to secure your account."
      />
      <div className="col gap-4">
        <InputField label="Password">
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

        <Button variant="primary" className="mt-2">
          Reset Password
        </Button>
      </div>
    </AuthCard>
  );
};

export default ResetPassword;
