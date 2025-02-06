import PropTypes from "prop-types";

const GroupComponent = ({ className = "" }) => {
  return (
    <div
      className={`absolute top-[773px] left-[1126px] w-[405px] h-[105px] text-left text-base text-background font-paragraph-06 ${className}`}
    >
      <div className="absolute top-[66px] left-[0px] rounded-3xs bg-text flex flex-row items-center justify-center py-3.5 px-4">
        <div className="relative tracking-[0.02em] leading-[26px]">UIUX</div>
      </div>
      <div className="absolute top-[66px] left-[194px] rounded-3xs bg-text flex flex-row items-center justify-center py-3.5 px-4">
        <div className="relative tracking-[0.02em] leading-[26px]">
          Marketing
        </div>
      </div>
      <div className="absolute top-[66px] left-[72px] rounded-3xs border-gray-blue-500 border-[1px] border-solid flex flex-row items-center justify-center py-3.5 px-4 text-text">
        <div className="relative tracking-[0.02em] leading-[26px]">
          Mobile App
        </div>
      </div>
      <img
        className="absolute top-[1px] left-[213px] rounded-3xs w-[143.1px] h-[67.2px] object-contain"
        alt=""
        src="/frame-39683@2x.png"
      />
      <img
        className="absolute top-[4px] left-[28px] rounded-3xs w-[84.4px] h-[65.9px] object-contain"
        alt=""
        src="/frame-39685@2x.png"
      />
      <div className="absolute top-[66px] left-[307px] rounded-3xs border-gray-blue-500 border-[1px] border-solid flex flex-row items-center justify-center py-3.5 px-4 text-text">
        <div className="relative tracking-[0.02em] leading-[26px]">Website</div>
      </div>
      <img
        className="absolute top-[0px] left-[106px] rounded-3xs w-[112.8px] h-[69.1px] object-contain"
        alt=""
        src="/frame-39686@2x.png"
      />
    </div>
  );
};

GroupComponent.propTypes = {
  className: PropTypes.string,
};

export default GroupComponent;
