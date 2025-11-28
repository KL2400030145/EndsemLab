function Card({
  title,
  subtitle,
  children,
  background = "#ffffff",
  borderColor = "#e5e7eb",
  style = {},
}) {
  const cardStyle = {
    background,
    border: `1px solid ${borderColor}`,
    borderRadius: "10px",
    padding: "16px 18px",
    marginBottom: "16px",
    boxShadow: "0 1px 2px rgba(0,0,0,0.05)",
    width: "100%",          // full width of container
    boxSizing: "border-box", // so padding doesn’t shrink width
    ...style,
  };

  const titleStyle = {
    fontSize: "18px",
    fontWeight: 600,
    marginBottom: "4px",
  };

  const subtitleStyle = {
    fontSize: "13px",
    color: "#6b7280",
    marginBottom: "8px",
  };

  return (
    <div style={cardStyle}>
      {title && <div style={titleStyle}>{title}</div>}
      {subtitle && <div style={subtitleStyle}>{subtitle}</div>}
      {children}
    </div>
  );
}

export default Card;
