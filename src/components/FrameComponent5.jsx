import PropTypes from "prop-types";

const FrameComponent5 = ({ className = "" }) => {
  return (
    <section
      className={`self-stretch flex flex-row items-center justify-center pt-0 px-0 pb-10 box-border max-w-full text-left text-181xl text-darkgray font-paragraph-02-20 ${className}`}
    >
      <div className="flex-1 flex flex-col items-start justify-start pt-[215px] px-40 pb-32 box-border relative gap-10 max-w-full mq450:pt-[91px] mq450:pb-[54px] mq450:box-border mq850:gap-5 mq850:pt-[140px] mq850:px-10 mq850:pb-[83px] mq850:box-border mq1225:pl-20 mq1225:pr-20 mq1225:box-border">
        <img
          className="w-full h-full absolute !m-[0] top-[0px] right-[0px] bottom-[0px] left-[0px] max-w-full overflow-hidden max-h-full"
          alt=""
          src="/testimonial-background.svg"
        />
        <div className="w-[1065px] flex flex-row items-start justify-start relative max-w-full shrink-0">
          <h1 className="!m-[0] w-[77px] absolute top-[-47px] left-[0px] text-inherit leading-[131px] font-normal font-[inherit] flex items-center z-[1] mq450:text-31xl mq450:leading-[52px] mq850:text-61xl mq850:leading-[79px]">
            ”
          </h1>
          <h1 className="m-0 h-[315px] relative text-45xl leading-[79px] font-normal font-heading-01-72 text-white inline-block z-[2] mq450:text-19xl mq450:leading-[47px] mq850:text-32xl mq850:leading-[63px]">
            They think about products in terms of how it works and not just how
            it looks. They’re experts at what they do.
          </h1>
        </div>
        <div className="w-[1056.8px] h-[0.8px] relative border-gray-blue-400 border-t-[0.8px] border-solid box-border max-w-full z-[1]" />
        <div className="w-[1068px] flex flex-row items-center justify-between gap-5 max-w-full z-[1] text-5xl text-white mq850:flex-wrap">
          <div className="w-[280px] flex flex-row items-start justify-start gap-4">
            <img
              className="h-[76px] w-[76px] rounded-181xl object-cover"
              loading="lazy"
              alt=""
              src="/avatar@2x.png"
            />
            <div className="flex-1 flex flex-col items-start justify-start gap-1">
              <h3 className="m-0 self-stretch h-9 relative text-inherit tracking-[0.02em] leading-[47px] font-bold font-[inherit] inline-block mq450:text-lgi mq450:leading-[38px]">
                Jimmy Aderson
              </h3>
              <div className="self-stretch relative text-sm tracking-[0.02em] leading-[18px] text-gray-300">
                <p className="m-0">{`Founder & CEO,`}</p>
                <p className="m-0">Google</p>
              </div>
            </div>
          </div>
          <div className="w-[170px] flex flex-row items-start justify-start py-5 px-0 box-border gap-8 text-base text-gray-blue-300">
            <div className="flex flex-row items-center justify-start gap-1">
              <img
                className="h-7 w-7 relative overflow-hidden shrink-0"
                loading="lazy"
                alt=""
                src="/arrowleft02.svg"
              />
              <div className="h-[11px] relative tracking-[0.02em] leading-[26px] flex items-center min-w-[38px]">
                Prev
              </div>
            </div>
            <div className="flex flex-row items-center justify-start gap-1 text-white">
              <div className="h-[11px] relative tracking-[0.02em] leading-[26px] flex items-center min-w-[38px]">
                Next
              </div>
              <img
                className="h-7 w-7 relative overflow-hidden shrink-0"
                loading="lazy"
                alt=""
                src="/arrowright02.svg"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

FrameComponent5.propTypes = {
  className: PropTypes.string,
};

export default FrameComponent5;
