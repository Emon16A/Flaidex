import PropTypes from "prop-types";

const TertiaryButton = ({ className = "", property1 = "Frame 39820" }) => {
  return (
    <div
      className={`absolute top-[6863px] left-[calc(50%_-_800px)] w-[1600px] h-32 text-left text-5xl text-text font-paragraph-06 ${className}`}
      data-property1={property1}
    >
      <div className="absolute top-[0px] left-[0px] rounded-47xl border-gray-300 border-[1px] border-solid box-border w-[1600px] h-32" />
      <div className="absolute top-[0px] left-[0px] rounded-47xl bg-gray-100 w-[1600px] h-32 opacity-[0]" />
      <div className="absolute top-[41px] left-[698px] flex flex-row items-center justify-start gap-1">
        <div className="relative tracking-[0.02em] leading-[47px]">
          View All Work
        </div>
        <img
          className="w-8 relative h-8 overflow-hidden shrink-0"
          alt=""
          src="/arrowupright01-8.svg"
        />
      </div>
    </div>
  );
};

TertiaryButton.propTypes = {
  className: PropTypes.string,

  /** Variant props */
  property1: PropTypes.number,
};

export default TertiaryButton;
