import clsx from "clsx";

type Props = {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: "primary" | "secondary";
};

export default function Button({ children, onClick, variant = "primary" }: Props) {
  return (
    <button
      onClick={onClick}
      className={clsx(
        "px-4 py-2 rounded-xl font-medium transition",
        variant === "primary" &&
          "bg-primary text-white hover:opacity-90",
        variant === "secondary" &&
          "bg-gray-200 dark:bg-gray-700 text-black dark:text-white"
      )}
    >
      {children}
    </button>
  );
}