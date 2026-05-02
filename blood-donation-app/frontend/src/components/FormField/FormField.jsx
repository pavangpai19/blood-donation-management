/**
 * Reusable form field — consolidates the duplicated MF and DF from the original App.jsx.
 */
export default function FormField({ label, value, onChange, placeholder, type = "text" }) {
  return (
    <div className="form-group">
      <label className="label">{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="input"
      />
    </div>
  );
}
