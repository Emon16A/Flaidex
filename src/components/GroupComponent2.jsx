import PropTypes from "prop-types";

const GroupComponent2 = ({ className = "" }) => {
  return (
    <div
      className={`absolute top-[11857px] left-[160px] w-[1600px] h-[1530px] text-left text-xl text-background font-paragraph-06 ${className}`}
    >
      <div className="absolute top-[1213px] left-[103px] w-[1396px] h-[188.9px]">
        <img
          className="absolute top-[40px] left-[177px] rounded-81xl w-[187.6px] h-[87.9px] object-contain"
          alt=""
          src="/element@2x.png"
        />
        <img
          className="absolute top-[113.2px] left-[346.8px] rounded-81xl w-[200.2px] h-[73.8px] object-contain"
          alt=""
          src="/element1@2x.png"
        />
        <img
          className="absolute top-[31px] left-[667px] rounded-81xl w-[217.1px] h-[94.6px] object-contain"
          alt=""
          src="/frame-39688@2x.png"
        />
        <img
          className="absolute top-[0px] left-[500px] rounded-81xl w-[176.5px] h-[105.9px] object-contain"
          alt=""
          src="/element2@2x.png"
        />
        <img
          className="absolute top-[47px] left-[895px] rounded-81xl w-[197.1px] h-[91.3px] object-contain"
          alt=""
          src="/element3@2x.png"
        />
        <div className="absolute top-[119px] left-[1238px] rounded-81xl bg-foundation-blue-lighter border-background border-[0.7px] border-solid flex flex-col items-start justify-start py-[17px] px-[47px]">
          <div className="flex flex-row items-center justify-center">
            <div className="relative tracking-[0.02em] leading-[32.4px]">
              Clutch
            </div>
          </div>
        </div>
        <img
          className="absolute top-[106px] left-[1069px] rounded-81xl w-[172.7px] h-[82.9px] object-contain"
          alt=""
          src="/frame-39689@2x.png"
        />
        <img
          className="absolute top-[33px] left-[0px] rounded-81xl w-[186.6px] h-[99.8px] object-contain"
          alt=""
          src="/frame-39685-1@2x.png"
        />
        <img
          className="absolute top-[47px] left-[359px] rounded-81xl w-[152.2px] h-[72.1px] object-contain"
          alt=""
          src="/frame-39686-1@2x.png"
        />
      </div>
      <img
        className="absolute top-[0px] left-[calc(50%_-_800px)] w-[1600px] h-[1530px]"
        alt=""
        src="/mask-group.svg"
      />
    </div>
  );
};

GroupComponent2.propTypes = {
  className: PropTypes.string,
};

export default GroupComponent2;
