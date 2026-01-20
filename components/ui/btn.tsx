const Button = ({
  className,
  children,
  variant,
  onClick,
}: {
  children?: React.ReactNode;
  className?: string;
  variant?: "primary" | "secondary";
  onClick?: () => void;
}) => {
  const color =
    variant === "primary"
      ? "bg-blue-600 text-white"
      : "bg-transparent border border-gray-400";

  return (
    <button
      className={` ${color} ${className} py-2 px-5 flex items-center justify-center w-full rounded-md font-semibold text-sm cursor-pointer
      `}
      onClick={onClick}
    >
      {children}
    </button>
  );
};

export default Button;
