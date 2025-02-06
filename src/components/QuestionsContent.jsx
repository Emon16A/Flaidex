import FullCircle from "./FullCircle";
import PlusSquare from "./PlusSquare";
import PropTypes from "prop-types";

const QuestionsContent = ({ className = "" }) => {
  return (
    <div
      className={`self-stretch flex flex-col items-start justify-start gap-[32.7px] max-w-full text-left text-61xl text-text font-heading-01-72 mq850:gap-4 ${className}`}
    >
      <div className="self-stretch flex flex-row items-start justify-between gap-5 max-w-full mq1225:flex-wrap">
        <h1 className="m-0 relative text-inherit leading-[106px] font-normal font-[inherit] inline-block min-h-[318px] max-w-full mq450:text-5xl mq450:leading-[42px] mq850:text-21xl mq850:leading-[64px]">
          <p className="m-0">FREQUENTLY ASKED</p>
          <p className="m-0">QUESTIONS</p>
        </h1>
        <FullCircle property1="initial" />
      </div>
      <div className="w-[1602px] flex flex-col items-end justify-start pt-0 px-0 pb-px box-border gap-[56.3px] max-w-full text-23xl font-paragraph-02-20 mq850:gap-7">
        <div className="self-stretch rounded-13xl bg-text flex flex-row items-start justify-between pt-[30px] pb-[31.3px] pl-8 pr-[27px] box-border max-w-full shrink-0 gap-5 text-white mq1525:flex-wrap">
          <div className="h-[275px] w-[1602px] relative rounded-13xl bg-text hidden max-w-full" />
          <div className="w-[1322.6px] flex flex-col items-start justify-start pt-[7.3px] px-0 pb-0 box-border max-w-full">
            <div className="self-stretch flex flex-col items-start justify-start gap-[27.4px] max-w-full">
              <h1 className="m-0 w-[958px] relative text-inherit leading-[37.4px] font-normal font-[inherit] inline-block max-w-full z-[1] mq450:text-6xl mq450:leading-[22px] mq850:text-15xl mq850:leading-[30px]">
                What is a concept, and what does it include?
              </h1>
              <h3 className="m-0 relative text-5xl tracking-[0.02em] leading-[47px] font-normal font-[inherit] z-[1] mq450:text-lgi mq450:leading-[38px]">
                Concept is an idea wrapped into a design. Depending on the
                complexity of the product, it’s either a 3-5 informational
                blocks (landing page), a 2-5 of screens (mobile app), or a
                2-primary screens (dashboard). If, to be recognized the idea
                requires animation — it can be added free of charge.
              </h3>
            </div>
          </div>
          <img
            className="h-12 w-[43.1px] relative overflow-hidden shrink-0 z-[1]"
            loading="lazy"
            alt=""
            src="/minus.svg"
          />
        </div>
        <div className="w-[1591.8px] flex flex-row items-start justify-end pt-0 px-[19px] pb-[3.7px] box-border max-w-full shrink-0">
          <div className="flex-1 flex flex-row items-start justify-between max-w-full gap-5 mq1225:flex-wrap">
            <div className="w-[900px] flex flex-col items-start justify-start pt-[5.2px] px-0 pb-0 box-border max-w-full">
              <h1 className="m-0 self-stretch relative text-inherit leading-[37.4px] font-normal font-[inherit] shrink-0 mq450:text-6xl mq450:leading-[22px] mq850:text-15xl mq850:leading-[30px]">
                What is a concept, and what does it include?
              </h1>
            </div>
            <PlusSquare property1="Default" />
          </div>
        </div>
        <div className="self-stretch flex flex-row items-start justify-end pt-0 pb-[2.7px] pl-[29px] pr-[25px] box-border max-w-full">
          <img
            className="flex-1 relative max-w-full overflow-hidden max-h-full"
            alt=""
            src="/question-content.svg"
          />
        </div>
        <div className="self-stretch flex flex-row items-start justify-end pt-0 pb-[3.4px] pl-[29px] pr-[19px] box-border max-w-full shrink-0">
          <div className="flex-1 flex flex-row items-start justify-between max-w-full gap-5 mq1225:flex-wrap">
            <div className="w-[903px] flex flex-col items-start justify-start pt-[4.9px] px-0 pb-0 box-border max-w-full">
              <div className="self-stretch flex flex-row items-start justify-start max-w-full shrink-0">
                <h1 className="m-0 flex-1 relative text-inherit leading-[37.4px] font-normal font-[inherit] inline-block max-w-full mq450:text-6xl mq450:leading-[22px] mq850:text-15xl mq850:leading-[30px]">{`What is a concept, and what does it `}</h1>
                <h1 className="m-0 flex-1 relative text-inherit leading-[37.4px] font-normal font-[inherit] inline-block max-w-full z-[1] ml-[-902.8px] mq450:text-6xl mq450:leading-[22px] mq850:text-15xl mq850:leading-[30px]">
                  What is a concept, and what does it include?
                </h1>
              </div>
            </div>
            <img
              className="h-12 w-[43.1px] relative overflow-hidden shrink-0"
              loading="lazy"
              alt=""
              src="/plussignsquare.svg"
            />
          </div>
        </div>
        <div className="self-stretch flex flex-row items-start justify-end pt-0 pb-[3px] pl-[29px] pr-[25px] box-border max-w-full">
          <div className="h-px flex-1 flex flex-col items-start justify-start pt-0 px-0 pb-px box-border max-w-full">
            <img
              className="self-stretch relative max-w-full overflow-hidden max-h-full"
              alt=""
              src="/vector-4139.svg"
            />
            <img
              className="self-stretch relative max-w-full overflow-hidden max-h-full z-[1]"
              alt=""
              src="/vector-4139.svg"
            />
          </div>
        </div>
        <div className="self-stretch flex flex-row items-start justify-end pt-0 pb-[3px] pl-[29px] pr-[19px] box-border max-w-full shrink-0">
          <div className="flex-1 flex flex-row items-start justify-between max-w-full gap-5 mq1225:flex-wrap">
            <div className="w-[903px] flex flex-col items-start justify-start pt-[4.5px] px-0 pb-0 box-border max-w-full">
              <div className="self-stretch flex flex-row items-start justify-start max-w-full">
                <h1 className="m-0 flex-1 relative text-inherit leading-[37.4px] font-normal font-[inherit] inline-block max-w-full mq450:text-6xl mq450:leading-[22px] mq850:text-15xl mq850:leading-[30px]">{`What is a concept, and what does it `}</h1>
                <h1 className="m-0 flex-1 relative text-inherit leading-[37.4px] font-normal font-[inherit] inline-block max-w-full z-[1] ml-[-902.8px] mq450:text-6xl mq450:leading-[22px] mq850:text-15xl mq850:leading-[30px]">
                  What is a concept, and what does it include?
                </h1>
              </div>
            </div>
            <img
              className="h-12 w-[43.1px] relative overflow-hidden shrink-0"
              loading="lazy"
              alt=""
              src="/plussignsquare.svg"
            />
          </div>
        </div>
        <div className="self-stretch flex flex-row items-start justify-end py-0 pl-[29px] pr-[25px] box-border max-w-full">
          <img
            className="flex-1 relative max-w-full overflow-hidden max-h-full"
            alt=""
            src="/vector-4140.svg"
          />
        </div>
      </div>
    </div>
  );
};

QuestionsContent.propTypes = {
  className: PropTypes.string,
};

export default QuestionsContent;
