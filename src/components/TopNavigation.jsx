import "bootstrap/dist/css/bootstrap.min.css";
import PropTypes from "prop-types";
import { Button } from "react-bootstrap";
import Hover from "./Hover";

const TopNavigation = ({ className = "" }) => {
  return (
    <div
      className={`self-stretch flex flex-row items-start justify-start flex-wrap content-start gap-[39px] max-w-full text-left text-base text-typography-500 font-paragraph-02-20 mq850:gap-[19px] ${className}`}
    >
      <img
        className="h-[54px] w-[202px] relative"
        loading="lazy"
        alt=""
        src="/frame-8.svg"
      />
      <div className="flex-1 flex flex-col items-end justify-start gap-[71.8px] min-w-[1003px] max-w-full mq450:gap-[18px] mq850:gap-9 mq1225:min-w-full">
        <div className="w-[1208px] h-[54px] flex flex-row items-start justify-between top-[0] z-[99] sticky gap-5 max-w-full mq850:w-[718px]">
          <div className="w-[490px] [backdrop-filter:blur(42px)] rounded-9xl [background:linear-gradient(112.83deg,_rgba(234,_236,_245,_0.47),_rgba(234,_236,_245,_0.34),_rgba(234,_236,_245,_0.47))] border-gray1 border-[1px] border-solid box-border overflow-hidden shrink-0 flex flex-row items-start justify-start py-0.5 px-1 gap-1 max-w-full mq850:hidden">
            <div className="flex-1 flex flex-col items-start justify-start py-0 pl-0 pr-2 text-sm text-white">
              <div className="rounded-81xl bg-text overflow-hidden flex flex-row items-start justify-start py-3 px-[17px] gap-1">
                <div className="flex flex-col items-start justify-start pt-[3px] px-0 pb-0">
                  <a className="[text-decoration:none] relative leading-[18px] font-bold text-[inherit] inline-block min-w-[59px]">
                    Services
                  </a>
                </div>
                <img
                  className="h-6 w-6 relative overflow-hidden shrink-0"
                  loading="lazy"
                  alt=""
                  src="/arrowupright01.svg"
                />
              </div>
            </div>
            <div className="flex-[0.8304] rounded-81xl overflow-hidden flex flex-row items-start justify-start pt-[18px] pb-[21px] pl-[19px] pr-2">
              <a className="[text-decoration:none] h-[11px] flex-1 relative tracking-[0.02em] leading-[11px] text-[inherit] inline-block">
                Our Project
              </a>
            </div>
            <div className="flex-[0.6607] rounded-81xl overflow-hidden flex flex-row items-start justify-start py-[19.5px] px-[23px] text-center">
              <a className="[text-decoration:none] h-[11px] flex-1 relative tracking-[0.02em] leading-[11px] text-[inherit] inline-block">
                About Us
              </a>
            </div>
            <div className="rounded-81xl overflow-hidden flex flex-row items-start justify-start py-[19.5px] px-8 text-center">
              <a className="[text-decoration:none] h-[11px] flex-1 relative tracking-[0.02em] leading-[11px] text-[inherit] inline-block min-w-[37px]">
                Blog
              </a>
            </div>
          </div>
          <div className="w-[342px] flex flex-row items-start justify-start gap-6 max-w-full">
            <Button className="flex-1" variant="primary" />
            <Button
              destructive={false}
              hierarchy="Primary"
              icon="Default"
              size="xl"
              state="Default"
              iconTrailing
              iconLeading={false}
            />
          </div>
        </div>
        <div className="self-stretch flex flex-row items-start justify-start max-w-full text-white">
          <div className="w-[1451px] flex flex-row items-start justify-start gap-[70.2px] max-w-full mq450:gap-[18px] mq850:gap-[35px] mq850:pl-5 mq850:pr-5 mq850:box-border">
            <div className="h-[722.2px] flex-1 relative max-w-[calc(100%_-_186px)] mq850:max-w-full">
              <div className="absolute top-[645.2px] left-[817px] rounded-3xs bg-text flex flex-row items-start justify-start py-3.5 px-[15px] z-[1]">
                <div className="h-[11px] relative tracking-[0.02em] leading-[11px] inline-block">
                  UIUX
                </div>
              </div>
              <div className="absolute top-[645.2px] left-[1011px] rounded-3xs bg-text flex flex-row items-start justify-start py-3.5 pl-4 pr-[15px] z-[1]">
                <div className="h-[11px] relative tracking-[0.02em] leading-[11px] inline-block min-w-[82px]">
                  Marketing
                </div>
              </div>
              <div className="absolute top-[645.2px] left-[889px] rounded-3xs border-gray-blue-500 border-[1px] border-solid box-border h-[39px] flex flex-row items-start justify-start py-3 pl-4 pr-[13px] whitespace-nowrap z-[2] text-text">
                <div className="h-[11px] relative tracking-[0.02em] leading-[11px] inline-block min-w-[91px]">
                  Mobile App
                </div>
              </div>
              <div className="absolute top-[645.2px] left-[1124px] rounded-3xs border-gray-blue-500 border-[1px] border-solid box-border w-[98px] h-[39px] flex flex-row items-start justify-start py-3 pl-4 pr-[13px] z-[3] text-text">
                <div className="h-[11px] w-[67px] relative tracking-[0.02em] leading-[11px] inline-block shrink-0">
                  Website
                </div>
              </div>
              <div className="absolute top-[0px] left-[0px] w-full h-full">
                <img
                  className="absolute top-[0px] left-[0px] rounded-41xl w-full h-full"
                  alt=""
                  src="/subtract.svg"
                />
                <img
                  className="absolute top-[95.2px] left-[433.6px] w-[398.7px] h-[394px] object-cover z-[1]"
                  loading="lazy"
                  alt=""
                  src="/34-1@2x.png"
                />
                <img
                  className="absolute top-[552.2px] left-[436px] w-[62.1px] h-[66.4px] object-contain z-[2]"
                  loading="lazy"
                  alt=""
                  src="/vector.svg"
                />
                <img
                  className="absolute top-[580.2px] left-[1030px] rounded-3xs w-[143.1px] h-[67.2px] object-contain z-[2]"
                  loading="lazy"
                  alt=""
                  src="/frame-39683@2x.png"
                />
                <img
                  className="absolute top-[583.2px] left-[845px] rounded-3xs w-[84.4px] h-[65.9px] object-contain z-[3]"
                  alt=""
                  src="/frame-39685@2x.png"
                />
                <img
                  className="absolute top-[579.2px] left-[923px] rounded-3xs w-[112.8px] h-[69.1px] object-contain z-[4]"
                  alt=""
                  src="/frame-39686@2x.png"
                />
              </div>
            </div>
            <div className="flex flex-col items-start justify-start pt-[231.2px] px-0 pb-0 text-typography-300 mq450:pt-[2044.7px] mq450:box-border mq850:hidden">
              <div className="flex flex-col items-start justify-start gap-6">
                <div className="w-[107px] h-[11px] relative tracking-[0.02em] leading-[26px] flex items-center shrink-0">
                  Stay In Touch
                </div>
                <div className="flex flex-col items-start justify-start gap-4 text-typography-800">
                  <Hover
                    property1="Neutral"
                    dribbble="/dribbble.svg"
                    dribbble1="Dribbble"
                  />
                  <Hover
                    property1="Neutral"
                    hoverWidth="101px"
                    dribbble="/behance02.svg"
                    dribbble1="Behance"
                    dribbbleColor="#172b4d"
                    dribbbleWidth="71px"
                  />
                  <Hover
                    property1="Neutral"
                    hoverWidth="101px"
                    dribbble="/linkedin01.svg"
                    dribbble1="Linkedin"
                    dribbbleColor="#172b4d"
                    dribbbleWidth="67px"
                  />
                  <div className="w-[116px] h-[25px] flex flex-col items-end justify-start py-0 pl-0 pr-[15px] box-border gap-[5px] text-typography-500">
                    <div className="w-[101px] h-5 flex flex-row items-start justify-start relative">
                      <div className="w-[83px] absolute !m-[0] right-[-14px] bottom-[3px] tracking-[0.02em] leading-[26px] inline-block z-[0]">
                        Instagram
                      </div>
                      <img
                        className="mt-[-1px] w-6 relative h-6 overflow-hidden shrink-0 z-[1]"
                        alt=""
                        src="/instagram.svg"
                      />
                    </div>
                    <div className="w-[72px] h-[0.8px] flex flex-row items-start justify-end py-0 pl-0 pr-[5px] box-border">
                      <div className="w-[67.8px] relative border-typography-500 border-t-[0.8px] border-solid box-border h-[0.8px] opacity-[0]" />
                    </div>
                  </div>
                  <Hover
                    property1="Neutral"
                    hoverWidth="116px"
                    dribbble="/facebook01.svg"
                    dribbble1="Facebook"
                    dribbbleColor="#172b4d"
                    dribbbleWidth="78px"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

TopNavigation.propTypes = {
  className: PropTypes.string,
};

export default TopNavigation;
