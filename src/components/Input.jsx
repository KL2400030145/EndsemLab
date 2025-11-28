function Input({
  label,
  placeholder,
  value,
  onChange,
  type = "text",
  variant = "default",
  style = {},
}) {
  const containerStyle = {
    display: "flex",
    flexDirection: "column",
    marginBottom: "12px",
  };

  const labelStyle = {
    marginBottom: "4px",
    fontSize: "14px",
    fontWeight: 500,
  };

  const baseInputStyle = {
    padding: "8px 10px",
    borderRadius: "6px",
    border: "1px solid #d1d5db",
    fontSize: "14px",
  };

  const variants = {
    default: {},
    success: { borderColor: "#16a34a" },
    error: { borderColor: "#dc2626" },
  };

  const finalInputStyle = {
    ...baseInputStyle,
    ...(variants[variant] || {}),
    ...style,
  };

  return (
    <div style={containerStyle}>
      {label && <label style={labelStyle}>{label}</label>}
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        style={finalInputStyle}
      />
    </div>
  );
}

export default Input;
