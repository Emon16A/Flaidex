import SecondaryButtonV from "./SecondaryButtonV";
import PropTypes from "prop-types";

const FrameComponent3 = ({ className = "" }) => {
  return (
    <section
      className={`self-stretch flex flex-row items-start justify-start pt-0 px-0 pb-[82px] box-border max-w-full text-left text-5xl text-accent font-paragraph-02-20 mq850:pb-[34px] mq850:box-border mq1225:pb-[53px] mq1225:box-border ${className}`}
    >
      <div className="flex-1 bg-text overflow-hidden flex flex-row items-start justify-start py-[88px] pl-40 pr-[156px] box-border gap-[31px] max-w-full mq450:pt-[37px] mq450:pb-[37px] mq450:box-border mq850:gap-[15px] mq850:pl-10 mq850:pr-[39px] mq850:box-border mq1225:py-[57px] mq1225:pl-20 mq1225:pr-[78px] mq1225:box-border mq1525:flex-wrap">
        <div className="h-[928px] w-[1920px] relative bg-text hidden max-w-full" />
        <div className="h-[747px] flex flex-col items-start justify-start pt-[328px] px-0 pb-0 box-border max-w-full mq450:pt-[138px] mq450:box-border mq1225:pt-[213px] mq1225:box-border mq1225:min-w-full mq1525:flex-1">
          <img
            className="self-stretch h-[576px] relative max-w-full overflow-hidden shrink-0 z-[1] mq1525:self-stretch mq1525:w-auto"
            loading="lazy"
            alt=""
            src="/frame-39825.svg"
          />
        </div>
        <div className="flex-1 flex flex-col items-start justify-start gap-[77px] min-w-[689px] max-w-full mq850:gap-[19px] mq1225:gap-[38px] mq1225:min-w-full">
          <div className="self-stretch flex flex-col items-start justify-start relative gap-9 max-w-full z-[1] mq850:gap-[18px]">
            <div className="w-[1060px] flex flex-col items-start justify-start py-0 px-0 box-border gap-2 max-w-full shrink-0">
              <h3 className="m-0 w-28 relative text-inherit tracking-[0.02em] leading-[47px] font-normal font-[inherit] inline-block mq450:text-lgi mq450:leading-[38px]">
                About Us
              </h3>
              <h1 className="m-0 w-[1144px] relative text-45xl leading-[79px] font-normal font-heading-01-72 text-white inline-block max-w-[108%] mq450:text-19xl mq450:leading-[47px] mq850:text-32xl mq850:leading-[63px]">
                We are inspired to reach even greater heights when our clients
                share project results with us.
              </h1>
            </div>
            <div className="self-stretch h-[0.8px] relative border-gray-blue-400 border-t-[0.8px] border-solid box-border" />
            <div className="w-[726px] flex flex-col items-start justify-start gap-9 max-w-full text-29xl text-white mq850:gap-[18px]">
              <div className="self-stretch flex flex-row items-start justify-between gap-5 mq850:flex-wrap">
                <div className="w-[238px] flex flex-col items-start justify-center gap-3">
                  <div className="w-[127px] h-[47px] relative leading-[37.4px] flex items-end shrink-0 mq450:text-10xl mq450:leading-[22px] mq850:text-19xl mq850:leading-[30px]">
                    420+
                  </div>
                  <div className="self-stretch h-[37px] relative text-base tracking-[0.02em] leading-[26px] text-gray1 inline-block shrink-0">
                    We have completed these projects and products
                  </div>
                </div>
                <div className="w-[318px] flex flex-col items-start justify-center gap-3 mq850:flex-1">
                  <div className="self-stretch h-[47px] relative leading-[37.4px] flex items-end shrink-0 mq450:text-10xl mq450:leading-[22px] mq850:text-19xl mq850:leading-[30px]">
                    15.3
                  </div>
                  <div className="self-stretch h-[63px] relative text-base tracking-[0.02em] leading-[26px] text-gray1 inline-block">
                    Hours/month one specialist allocates to studying new trends
                    and technologies. Proved by our Hubstaff analytics :)
                  </div>
                </div>
              </div>
              <div className="self-stretch flex flex-row items-start justify-between gap-5 mq850:flex-wrap">
                <div className="w-[318px] flex flex-col items-start justify-center gap-3">
                  <div className="self-stretch h-[47px] relative leading-[37.4px] flex items-end shrink-0 mq450:text-10xl mq450:leading-[22px] mq850:text-19xl mq850:leading-[30px]">
                    84
                  </div>
                  <div className="self-stretch h-[37px] relative text-base tracking-[0.02em] leading-[26px] text-gray1 inline-block shrink-0">
                    Average rating of Studio clients’ apps on the App Store
                  </div>
                </div>
                <div className="w-[318px] flex flex-col items-start justify-center gap-3">
                  <div className="self-stretch h-[47px] relative leading-[37.4px] flex items-end shrink-0 mq450:text-10xl mq450:leading-[22px] mq850:text-19xl mq850:leading-[30px]">
                    214
                  </div>
                  <div className="self-stretch h-[37px] relative text-base tracking-[0.02em] leading-[26px] text-gray1 inline-block shrink-0">
                    Rating on the most reputable review platform, Clutch
                  </div>
                </div>
              </div>
            </div>
            <div className="w-[777px] h-[777px] absolute !m-[0] right-[-340px] bottom-[-568px] [filter:blur(262.8px)] rounded-[50%] [background:linear-gradient(64.89deg,_rgba(254,_190,_11,_0.6)_16.4%,_rgba(133,_46,_255,_0.6)_49.9%,_rgba(4,_6,_51,_0.6))] z-[2]" />
          </div>
          <SecondaryButtonV property1="default" />
        </div>
      </div>
    </section>
  );
};

FrameComponent3.propTypes = {
  className: PropTypes.string,
};

export default FrameComponent3;
