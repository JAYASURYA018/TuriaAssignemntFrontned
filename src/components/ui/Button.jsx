import clsx from "clsx";

export default function Button({ children, className, variant = "primary", ...rest }) {
  const base =
    "px-4 py-2 rounded-lg font-medium shadow hover:shadow-md active:scale-[0.97]";

  const variants = {
    primary:
      "bg-blue-600 text-white hover:bg-blue-700",
    outline:
      "border border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white",
    ghost: "text-blue-600 hover:bg-blue-50",
  };

  return (
    <button className={clsx(base, variants[variant], className)} {...rest}>
      {children}
    </button>
  );
}
