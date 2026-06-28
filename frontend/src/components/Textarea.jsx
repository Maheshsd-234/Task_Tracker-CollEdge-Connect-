const Textarea = ({
  label,
  name,
  value,
  onChange,
  error,
  placeholder,
  rows = 3,
  ...props
}) => {
  return (
    <div className="form-group">
      {label && (
        <label htmlFor={name} className="form-label">
          {label}
        </label>
      )}
      <textarea
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        rows={rows}
        className={`form-textarea ${error ? 'form-input-error' : ''}`}
        aria-invalid={!!error}
        {...props}
      />
      {error && (
        <span className="form-error" role="alert">
          {error}
        </span>
      )}
    </div>
  );
};

export default Textarea;
