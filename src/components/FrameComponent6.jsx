import Thumbnail from "./Thumbnail";
import Badge from "./Badge";
import SecondaryButton from "./SecondaryButton";
import PropTypes from "prop-types";

const FrameComponent6 = ({ className = "" }) => {
  return (
    <section
      className={`self-stretch flex flex-row items-start justify-center pt-0 px-5 pb-[234.1px] box-border max-w-full text-left text-5xl text-primary-1 font-paragraph-02-20 mq850:pb-16 mq850:box-border mq1225:pb-[99px] mq1225:box-border ${className}`}
    >
      <div className="flex flex-col items-start justify-start gap-[84px] max-w-full mq450:gap-[21px] mq850:gap-[42px]">
        <div className="w-[1027px] flex flex-col items-start justify-start gap-2 max-w-full">
          <h3 className="m-0 w-[209px] relative text-inherit tracking-[0.02em] leading-[47px] font-normal font-[inherit] inline-block mq450:text-lgi mq450:leading-[38px]">
            OUR PORTFOLIO
          </h3>
          <h1 className="m-0 self-stretch relative text-61xl leading-[106px] font-normal font-heading-01-72 text-text mq450:text-5xl mq450:leading-[42px] mq850:text-21xl mq850:leading-[64px]">
            <p className="m-0">User-centered design</p>
            <p className="m-0">encourages productivity</p>
            <p className="m-0">and boosts revenue</p>
          </h1>
        </div>
        <div className="self-stretch flex flex-col items-start justify-start gap-[54.1px] max-w-full text-17xl text-text font-heading-01-72 mq850:gap-[27px]">
          <div className="self-stretch flex flex-row items-start justify-start gap-[46.2px] max-w-full mq850:gap-[23px] mq1525:flex-wrap">
            <div className="flex-1 flex flex-col items-start justify-start gap-5 min-w-[505px] max-w-full mq850:min-w-full">
              <Thumbnail
                property1="default"
                previewImage="/frame-39812@2x.png"
              />
              <div className="self-stretch flex flex-row items-start justify-start gap-[52px] shrink-0 max-w-full mq450:gap-[26px] mq850:flex-wrap">
                <div className="flex-1 flex flex-col items-start justify-start gap-[13.5px] min-w-[374px] max-w-full mq450:min-w-full">
                  <h1 className="m-0 self-stretch relative text-inherit leading-[52px] font-normal font-[inherit] mq450:text-3xl mq450:leading-[31px] mq850:text-10xl mq850:leading-[42px]">
                    <p className="m-0">Fitbuddy - a fitness app</p>
                    <p className="m-0">for lifestyle</p>
                  </h1>
                  <div className="flex flex-row items-start justify-start gap-[17.9px]">
                    <Badge
                      color="Gray"
                      icon={false}
                      outline={false}
                      size="sm"
                      tagName="Lifestyle"
                      tagNameTextDecoration="none"
                    />
                    <Badge
                      color="Gray"
                      icon={false}
                      outline={false}
                      size="sm"
                      tagName="IOS"
                      tagNameTextDecoration="unset"
                    />
                    <Badge
                      color="Gray"
                      icon={false}
                      outline={false}
                      size="sm"
                      tagName="Android"
                      tagNameTextDecoration="none"
                    />
                  </div>
                </div>
                <div className="flex flex-col items-start justify-start pt-[51.2px] px-0 pb-0">
                  <SecondaryButton
                    property1="Default"
                    secondaryButtonHeight="43px"
                  />
                </div>
              </div>
            </div>
            <div className="flex-1 flex flex-col items-start justify-start pt-[84px] px-0 pb-0 box-border min-w-[505px] max-w-full mq450:pt-9 mq450:box-border mq850:pt-[55px] mq850:box-border mq850:min-w-full">
              <div className="self-stretch flex flex-col items-start justify-start gap-5 max-w-full">
                <Thumbnail
                  property1="default"
                  previewImage="/frame-39812-1@2x.png"
                />
                <div className="self-stretch flex flex-row items-start justify-start gap-[52px] shrink-0 max-w-full mq450:gap-[26px] mq850:flex-wrap">
                  <div className="flex-1 flex flex-col items-start justify-start gap-[13.5px] min-w-[374px] max-w-full mq450:min-w-full">
                    <h1 className="m-0 self-stretch relative text-inherit leading-[52px] font-normal font-[inherit] mq450:text-3xl mq450:leading-[31px] mq850:text-10xl mq850:leading-[42px]">
                      <p className="m-0">Fitbuddy - a fitness app</p>
                      <p className="m-0">for lifestyle</p>
                    </h1>
                    <div className="flex flex-row items-start justify-start gap-[17.9px]">
                      <Badge
                        color="Gray"
                        icon={false}
                        outline={false}
                        size="sm"
                        tagName="Lifestyle"
                        tagNameTextDecoration="unset"
                      />
                      <Badge
                        color="Gray"
                        icon={false}
                        outline={false}
                        size="sm"
                        tagName="IOS"
                        tagNameTextDecoration="unset"
                      />
                      <Badge
                        color="Gray"
                        icon={false}
                        outline={false}
                        size="sm"
                        tagName="Android"
                        tagNameTextDecoration="unset"
                      />
                    </div>
                  </div>
                  <div className="flex flex-col items-start justify-start pt-[51.2px] px-0 pb-0">
                    <SecondaryButton
                      property1="Default"
                      secondaryButtonHeight="unset"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="self-stretch flex flex-row items-start justify-start gap-[46.2px] max-w-full mq850:gap-[23px] mq1525:flex-wrap">
            <div className="flex-1 flex flex-col items-start justify-start gap-5 min-w-[505px] max-w-full mq850:min-w-full">
              <Thumbnail
                property1="default"
                previewImage="/frame-39812-2@2x.png"
              />
              <div className="self-stretch flex flex-row items-start justify-start gap-[52px] shrink-0 max-w-full mq450:gap-[26px] mq850:flex-wrap">
                <div className="flex-1 flex flex-col items-start justify-start gap-[13.5px] min-w-[374px] max-w-full mq450:min-w-full">
                  <h1 className="m-0 self-stretch relative text-inherit leading-[52px] font-normal font-[inherit] mq450:text-3xl mq450:leading-[31px] mq850:text-10xl mq850:leading-[42px]">
                    <p className="m-0">Fitbuddy - a fitness app</p>
                    <p className="m-0">for lifestyle</p>
                  </h1>
                  <div className="flex flex-row items-start justify-start gap-[17.9px]">
                    <Badge
                      color="Gray"
                      icon={false}
                      outline={false}
                      size="sm"
                      tagName="Lifestyle"
                      tagNameTextDecoration="none"
                    />
                    <Badge
                      color="Gray"
                      icon={false}
                      outline={false}
                      size="sm"
                      tagName="IOS"
                      tagNameTextDecoration="unset"
                    />
                    <Badge
                      color="Gray"
                      icon={false}
                      outline={false}
                      size="sm"
                      tagName="Android"
                      tagNameTextDecoration="none"
                    />
                  </div>
                </div>
                <div className="flex flex-col items-start justify-start pt-[51.2px] px-0 pb-0">
                  <SecondaryButton
                    property1="Default"
                    secondaryButtonHeight="unset"
                  />
                </div>
              </div>
            </div>
            <div className="flex-1 flex flex-col items-start justify-start pt-[84px] px-0 pb-0 box-border min-w-[505px] max-w-full mq450:pt-9 mq450:box-border mq850:pt-[55px] mq850:box-border mq850:min-w-full">
              <div className="self-stretch flex flex-col items-start justify-start gap-5 max-w-full">
                <Thumbnail
                  property1="default"
                  previewImage="/frame-39812-3@2x.png"
                />
                <div className="self-stretch flex flex-row items-start justify-start gap-[52px] shrink-0 max-w-full mq450:gap-[26px] mq850:flex-wrap">
                  <div className="flex-1 flex flex-col items-start justify-start gap-[13.5px] min-w-[374px] max-w-full mq450:min-w-full">
                    <h1 className="m-0 self-stretch relative text-inherit leading-[52px] font-normal font-[inherit] mq450:text-3xl mq450:leading-[31px] mq850:text-10xl mq850:leading-[42px]">
                      <p className="m-0">Fitbuddy - a fitness app</p>
                      <p className="m-0">for lifestyle</p>
                    </h1>
                    <div className="flex flex-row items-start justify-start gap-[17.9px]">
                      <Badge
                        color="Gray"
                        icon={false}
                        outline={false}
                        size="sm"
                        tagName="Lifestyle"
                        tagNameTextDecoration="unset"
                      />
                      <Badge
                        color="Gray"
                        icon={false}
                        outline={false}
                        size="sm"
                        tagName="IOS"
                        tagNameTextDecoration="unset"
                      />
                      <Badge
                        color="Gray"
                        icon={false}
                        outline={false}
                        size="sm"
                        tagName="Android"
                        tagNameTextDecoration="unset"
                      />
                    </div>
                  </div>
                  <div className="flex flex-col items-start justify-start pt-[51.2px] px-0 pb-0">
                    <SecondaryButton
                      property1="Default"
                      secondaryButtonHeight="unset"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

FrameComponent6.propTypes = {
  className: PropTypes.string,
};

export default FrameComponent6;
