import PropTypes from "prop-types";

const FrameComponent1 = ({ className = "" }) => {
  return (
    <div
      className={`absolute top-[7155px] left-[0px] w-[1920px] h-[814px] text-left text-181xl text-background font-paragraph-06 ${className}`}
    >
      <img
        className="absolute top-[0px] left-[0px] w-[1920px] h-[814px] overflow-hidden"
        alt=""
        src="/testimonial-background.svg"
      />
      <div className="absolute top-[140px] left-[160px] w-[1065px] h-[534px]">
        <div className="absolute top-[28px] left-[0px] leading-[131px] text-gray-400 opacity-[0.3]">
          ”
        </div>
        <div className="absolute top-[75px] left-[0px] text-45xl leading-[79px] font-heading-02-title-64 inline-block w-[1065px] h-[315px]">
          They think about products in terms of how it works and not just how it
          looks. They’re experts at what they do.
        </div>
        <div className="absolute top-[429.6px] left-[-0.4px] border-gray-blue-400 border-t-[0.8px] border-solid box-border w-[1056.8px] h-[0.8px]" />
        <div className="absolute top-[470px] left-[0px] flex flex-row items-center justify-start gap-[618px] text-5xl">
          <div className="flex flex-row items-start justify-start gap-4">
            <img
              className="w-[76px] rounded-181xl h-[76px] object-cover"
              alt=""
              src="/avatar@2x.png"
            />
            <div className="self-stretch flex flex-col items-start justify-start gap-1">
              <b className="w-[188px] flex-1 relative tracking-[0.02em] leading-[47px] inline-block">
                Jimmy Aderson
              </b>
              <div className="w-[188px] flex-1 relative text-sm tracking-[0.02em] leading-[18px] text-gray-300 inline-block">
                <p className="m-0">{`Founder & CEO,`}</p>
                <p className="m-0">Google</p>
              </div>
            </div>
          </div>
          <div className="flex flex-row items-start justify-start gap-8 text-base text-gray-blue-300">
            <div className="flex flex-row items-center justify-start gap-1">
              <img
                className="w-7 relative h-7 overflow-hidden shrink-0"
                alt=""
                src="/arrowleft02.svg"
              />
              <div className="relative tracking-[0.02em] leading-[26px]">
                Prev
              </div>
            </div>
            <div className="flex flex-row items-center justify-start gap-1 text-background">
              <div className="relative tracking-[0.02em] leading-[26px]">
                Next
              </div>
              <img
                className="w-7 relative h-7 overflow-hidden shrink-0"
                alt=""
                src="/arrowright02.svg"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

FrameComponent1.propTypes = {
  className: PropTypes.string,
};

export default FrameComponent1;
