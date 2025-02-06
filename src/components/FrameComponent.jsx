import PropTypes from "prop-types";
import SecondaryButtonV from "./SecondaryButtonV";

const FrameComponent = ({ className = "" }) => {
  return (
    <div
      className={`absolute top-[2630px] left-[0px] w-[1920px] h-[923px] overflow-hidden text-left text-5xl text-accent font-paragraph-06 ${className}`}
    >
      <div className="absolute top-[0px] left-[calc(50%_-_960px)] bg-text w-[1920px] h-[928px]" />
      <div className="absolute top-[88px] left-[704px] flex flex-col items-start justify-start gap-9">
        <div className="w-[1060px] flex flex-col items-start justify-start gap-2">
          <div className="relative tracking-[0.02em] leading-[47px]">
            About Us
          </div>
          <div className="w-[1144px] relative text-45xl leading-[79px] font-heading-02-title-64 text-background inline-block">
            We are inspired to reach even greater heights when our clients share
            project results with us.
          </div>
        </div>
        <div className="w-[1056.8px] relative border-gray-blue-400 border-t-[0.8px] border-solid box-border h-[0.8px]" />
        <div className="flex flex-col items-start justify-start gap-9 text-29xl text-background">
          <div className="flex flex-row items-start justify-start gap-[170px]">
            <div className="flex flex-col items-start justify-center gap-3">
              <div className="w-[126px] relative leading-[37.4px] flex items-end h-[47px] shrink-0">
                420+
              </div>
              <div className="w-[238px] relative text-base tracking-[0.02em] leading-[26px] inline-block opacity-[0.7] mix-blend-normal">
                We have completed these projects and products
              </div>
            </div>
            <div className="flex flex-col items-start justify-center gap-3">
              <div className="self-stretch relative leading-[37.4px] flex items-end h-[47px] shrink-0">
                15.3
              </div>
              <div className="w-[318px] relative text-base tracking-[0.02em] leading-[26px] inline-block opacity-[0.7] mix-blend-normal">
                Hours/month one specialist allocates to studying new trends and
                technologies. Proved by our Hubstaff analytics :
              </div>
            </div>
          </div>
          <div className="flex flex-row items-start justify-start gap-[90px]">
            <div className="flex flex-col items-start justify-center gap-3">
              <div className="self-stretch relative leading-[37.4px] flex items-end h-[47px] shrink-0">
                84
              </div>
              <div className="w-[318px] relative text-base tracking-[0.02em] leading-[26px] inline-block opacity-[0.7] mix-blend-normal">
                Average rating of Studio clients’ apps on the App Store
              </div>
            </div>
            <div className="flex flex-col items-start justify-center gap-3">
              <div className="self-stretch relative leading-[37.4px] flex items-end h-[47px] shrink-0">
                214
              </div>
              <div className="w-[318px] relative text-base tracking-[0.02em] leading-[26px] inline-block opacity-[0.7] mix-blend-normal">
                Rating on the most reputable review platform, Clutch
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute top-[497px] left-[1327px] [filter:blur(262.8px)] rounded-[50%] [background:linear-gradient(64.89deg,_#febe0b_16.4%,_#852eff_49.9%,_#040633)] w-[777px] h-[777px] opacity-[0.6] mix-blend-normal" />
      <SecondaryButtonV property1="default" />
      <img
        className="absolute top-[416px] left-[160px] w-[513px] h-[576px]"
        alt=""
        src="/frame-39825.svg"
      />
    </div>
  );
};

FrameComponent.propTypes = {
  className: PropTypes.string,
};

export default FrameComponent;
