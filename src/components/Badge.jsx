import { useMemo } from "react";
import PropTypes from "prop-types";

const Badge = ({
  className = "",
  color = "Primary",
  icon = false,
  outline = false,
  size = "sm",
  tagName,
  tagNameTextDecoration,
}) => {
  const textStyle = useMemo(() => {
    return {
      textDecoration: tagNameTextDecoration,
    };
  }, [tagNameTextDecoration]);

  return (
    <div
      className={`w-[87.9px] rounded-mini-3 bg-gray-100 h-7 flex flex-row items-center justify-center py-[1.8px] px-[7.2px] box-border mix-blend-multiply text-center text-base text-gray-700 font-paragraph-06 ${className}`}
      data-color={color}
      data-icon={icon}
      data-outline={outline}
      data-size={size}
    >
      <div
        className="relative tracking-[0.02em] leading-[26px]"
        style={textStyle}
      >
        {tagName}
      </div>
    </div>
  );
};

Badge.propTypes = {
  className: PropTypes.string,
  tagName: PropTypes.string,

  /** Variant props */
  color: PropTypes.number,
  icon: PropTypes.bool,
  outline: PropTypes.bool,
  size: PropTypes.number,

  /** Style props */
  tagNameTextDecoration: PropTypes.string,
};

export default Badge;
