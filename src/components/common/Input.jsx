import './Input.css';

function Input({
  label,
  id,
  type = 'text',
  value,
  onChange,
  placeholder,
  error,
}) {
  return (
    <div className="input-group">
      {label && (
        <label htmlFor={id} className="input-label">
          {label}
        </label>
      )}

      <input
        id={id}
        name={id}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`input-field ${error ? 'input-field-error' : ''}`}
      />

      {error && <p className="input-error">{error}</p>}
    </div>
  );
}

export default Input;