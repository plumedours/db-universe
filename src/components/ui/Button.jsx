const Button = ({
  children,
  variant = "primary",
  size = "medium",
  disabled = false,
  className = "",
  ...props
}) => {
  const baseClasses =
    "font-rajdhani font-semibold rounded-lg transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-background-dark";

  const variants = {
    primary:
      "db-gradient text-white shadow-lg hover:shadow-xl focus:ring-db-orange",
    secondary:
      "bg-db-blue text-white hover:bg-db-blue-light focus:ring-db-blue",
    danger: "bg-db-red text-white hover:bg-db-red-light focus:ring-db-red",
    success:
      "bg-db-green text-white hover:bg-db-green-light focus:ring-db-green",
    ghost:
      "bg-transparent border border-gray-600 text-white hover:bg-white/10 focus:ring-gray-400",
  };

  const sizes = {
    small: "px-3 py-1.5 text-sm",
    medium: "px-6 py-3 text-base",
    large: "px-8 py-4 text-lg",
  };

  const disabledClasses = "opacity-50 cursor-not-allowed hover:scale-100";

  return (
    <button
      className={`
        ${baseClasses} 
        ${variants[variant]} 
        ${sizes[size]}
        ${disabled ? disabledClasses : ""}
        ${className}
      `}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
