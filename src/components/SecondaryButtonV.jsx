import PropTypes from "prop-types";

const SecondaryButtonV = ({ className = "", property1 = 0 }) => { // Changed "default" to 0
  return (
    <div
      className={`absolute top-[783px] left-[704px] w-[184px] h-[52px] overflow-hidden flex flex-row items-start justify-start text-left text-base text-background font-paragraph-06 ${className}`}
      data-property1={property1}
    >
      <div className="self-stretch flex-1 rounded-70xl-7 bg-primary-1 overflow-hidden flex flex-row items-center justify-center py-[14.3px] pl-[21.5px] pr-[25.1px] relative gap-[7.2px]">
        <div className="w-px absolute !m-[0] top-[calc(50%_-_22px)] left-[0px] bg-accent h-12 overflow-hidden shrink-0 opacity-[0] z-[0]" />
        <div className="relative tracking-[0.02em] leading-[26px] z-[1]">
          Get In touch
        </div>
        <img
          className="w-[17.9px] relative h-[17.9px] overflow-hidden shrink-0 z-[2]"
          alt=""
          src="/arrowupright01-1.svg"
        />
      </div>
    </div>
  );
};

SecondaryButtonV.propTypes = {
  className: PropTypes.string,
  /** Variant props */
  property1: PropTypes.number,
};

export default SecondaryButtonV;
