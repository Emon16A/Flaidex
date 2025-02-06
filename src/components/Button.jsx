import PropTypes from "prop-types";

const Button = ({
  className = "",
  destructive = false,
  hierarchy = "Primary",  // Default value as string
  icon = "Dot leading",  // Default value as string
  size = "md",           // Default value as string
  state = "Default",     // Default value as string
  iconTrailing = true,
  iconLeading = false,
}) => {
  return (
    <div
      className={`rounded-lg bg-gray-100 h-[52px] overflow-hidden flex flex-row items-center justify-center py-3 px-5 box-border gap-2 text-left text-base text-text font-paragraph-06 ${className}`}
      data-destructive={destructive}
      data-hierarchy={hierarchy}
      data-icon={icon}
      data-size={size}
      data-state={state}
    >
      {iconLeading && (
        <img
          className="w-5 relative h-5 overflow-hidden shrink-0"
          alt=""
          src="/placeholder.svg"
        />
      )}
      <div className="relative tracking-[0.02em] leading-[26px]">ENG</div>
      {iconTrailing && (
        <img
          className="w-5 relative h-5 overflow-hidden shrink-0"
          alt=""
          src="/chevrondown.svg"
        />
      )}
    </div>
  );
};

Button.propTypes = {
  className: PropTypes.string,
  iconTrailing: PropTypes.bool,
  iconLeading: PropTypes.bool,

  /** Variant props */
  destructive: PropTypes.bool,
  hierarchy: PropTypes.string,  // Changed to string to match the default value
  icon: PropTypes.string,      // Changed to string to match the default value
  size: PropTypes.string,      // Changed to string to match the default value
  state: PropTypes.string,     // Changed to string to match the default value
};

export default Button;
