function Button({ label, onClick, variant = "primary", style = {} }) {
  const baseStyle = {
    padding: "10px 16px",
    borderRadius: "6px",
    border: "none",
    cursor: "pointer",
    fontSize: "14px",
    marginRight: "8px",
  };

  const variants = {
    primary: { backgroundColor: "#2563eb", color: "#ffffff" },
    secondary: { backgroundColor: "#e5e7eb", color: "#111827" },
    danger: { backgroundColor: "#dc2626", color: "#ffffff" },
    outline: {
      backgroundColor: "transparent",
      color: "#2563eb",
      border: "1px solid #2563eb",
    },
  };

  const finalStyle = { ...baseStyle, ...(variants[variant] || {}), ...style };

  return (
    <button style={finalStyle} onClick={onClick}>
      {label}
    </button>
  );
}

export default Button;
