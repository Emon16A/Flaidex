import PropTypes from "prop-types";
import { useMemo } from "react";

const Hover = ({
  className = "",
  property1 = "Neutral",
  dribbble,
  dribbble1,
  hoverWidth,
  dribbbleColor,
  dribbbleWidth,
  hoverTop,
}) => {
  const hoverStyle = useMemo(() => {
    return {
      width: hoverWidth,
      top: hoverTop,
    };
  }, [hoverWidth, hoverTop]);

  const dribbbleStyle = useMemo(() => {
    return {
      color: dribbbleColor,
      width: dribbbleWidth,
    };
  }, [dribbbleColor, dribbbleWidth]);

  return (
    <div
      className={`absolute top-[460px] left-[1644px] w-[101px] h-[25px] text-left text-base text-typography-800 font-paragraph-06 ${className}`}
      data-property1={property1}
      style={hoverStyle}
    >
      <div className="absolute top-[0px] left-[0px] w-[101px] h-5">
        <div
          className="absolute top-[6px] left-[32px] tracking-[0.02em] leading-[26px]"
          style={dribbbleStyle}
        >
          {dribbble1}
        </div>
        <img
          className="absolute top-[-1px] left-[0px] w-6 h-6 overflow-hidden"
          alt=""
          src={dribbble}
        />
      </div>
      <div className="absolute top-[24.6px] left-[28.6px] border-typography-500 border-t-[0.8px] border-solid box-border w-[67.8px] h-[0.8px] opacity-[0]" />
    </div>
  );
};

Hover.propTypes = {
  className: PropTypes.string,
  dribbble: PropTypes.string,
  dribbble1: PropTypes.string,

  /** Variant props */
  property1: PropTypes.number,

  /** Style props */
  hoverWidth: PropTypes.string,
  dribbbleColor: PropTypes.string,
  dribbbleWidth: PropTypes.string,
  hoverTop: PropTypes.string,
};

export default Hover;
