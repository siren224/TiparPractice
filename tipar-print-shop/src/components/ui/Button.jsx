const variants = {
  primary: "bg-primary text-white hover:bg-primary/85",
  outline: "border border-line hover:bg-surface-2",
  danger: "bg-red-500 text-white hover:bg-red-600",
};

const sizes = {
  md: "px-4 py-2.5 text-sm",
  sm: "px-3 py-1.5 text-xs",
};

export const buttonClass = (variant = "primary", size = "md") =>
  `rounded-lg font-medium whitespace-nowrap transition cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${sizes[size]}`;

function Button({ variant, size, className = "", ...props }) {
  return (
    <button
      type="button"
      className={`${buttonClass(variant, size)} ${className}`}
      {...props}
    />
  );
}

export default Button;
