import './Button.css';

function Button({ children, onClick, type = 'button', variant = 'primary', fullWidth = false }) {
  const classNames = `btn btn-${variant} ${fullWidth ? 'btn-full' : ''}`;

  return (
    <button type={type} className={classNames} onClick={onClick}>
      {children}
    </button>
  );
}

export default Button;