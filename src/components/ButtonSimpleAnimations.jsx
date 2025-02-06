import PropTypes from "prop-types";

const ButtonSimpleAnimations = ({
  className = "",
  animationType = "Simple",
  radius = 0,
  state = "Normal",
  style = "Fill",
}) => {
  return (
    <div
      className={`overflow-hidden flex flex-row items-start justify-start text-left text-base text-background font-paragraph-06 ${className}`}
      data-animationType={animationType}
      data-radius={radius}
      data-state={state}
      data-style={style}
    >
      <div className="rounded-70xl-7 bg-text h-[43px] overflow-hidden flex flex-row items-center justify-center py-[14.3px] pl-[21.5px] pr-[25.1px] box-border relative gap-[7.2px]">
        <div className="w-[0.9px] absolute !m-[0] top-[calc(50%_-_21.5px)] left-[0px] bg-background h-[43px] overflow-hidden shrink-0 opacity-[0] z-[0]" />
        <b className="relative tracking-[0.02em] leading-[26px] z-[1]">
          View Work
        </b>
        <img
          className="w-[17.9px] relative h-[17.9px] overflow-hidden shrink-0 z-[2]"
          alt=""
          src="/arrowupright01-2.svg"
        />
      </div>
    </div>
  );
};

ButtonSimpleAnimations.propTypes = {
  className: PropTypes.string,

  /** Variant props */
  animationType: PropTypes.number,
  radius: PropTypes.number,
  state: PropTypes.number,
  style: PropTypes.number,
};

export default ButtonSimpleAnimations;
