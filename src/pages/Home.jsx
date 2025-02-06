import Badge from "../components/Badge";
import Button from "../components/Button";
import FrameComponent from "../components/FrameComponent";
import FrameComponent1 from "../components/FrameComponent1";
import FullCircle from "../components/FullCircle";
import GroupComponent from "../components/GroupComponent";
import GroupComponent1 from "../components/GroupComponent1";
import GroupComponent2 from "../components/GroupComponent2";
import Hover from "../components/Hover";
import PlusSquare from "../components/PlusSquare";
import SecondaryButton from "../components/SecondaryButton";
import TertiaryButton from "../components/TertiaryButton";
import Thumbnail from "../components/Thumbnail";
import '../global.css';
const Home = () => {
  return (
    <div className="relative flex-col bg-background h-[13522px] overflow-hidden text-left text-23xl text-text font-paragraph-06">
      <div className="flex justify-center items-center pt-24 px-6 relative">
        <div className="relative  pt-12 rounded-4xl border-4 border-blue-300">
          <img src="/subtract.svg" alt="SVG" className="mx-auto" />
          /</div>
      </div>


      <div className="absolute top-[1093.91px] left-1/2 -translate-x-[1147.5px] w-[2280.2px] h-[176.1px] overflow-hidden">
        <div
          className="flex w-[4560.4px] animate-slide"
          style={{ animation: "slide 10s linear infinite" }}
        >
          <img
            className="w-[2280.2px] h-[176.1px] object-cover"
            alt=""
            src="/group-39735@2x.png"
          />
          <img
            className="w-[2280.2px] h-[176.1px] object-cover"
            alt=""
            src="/group-39735@2x.png"
          />
        </div>

        <style>
          {`
      @keyframes slide {
        0% { transform: translateX(0); }
        100% { transform: translateX(-50%); }
      }
    `}
        </style>
      </div>



      <img
        className="absolute top-[calc(50%_-_6472px)] left-[calc(50%_-_217.4px)] w-[390.7px] h-[384px] right-0 "
        alt=""
        src="/34-1@2x.png"
      />
      <div className="absolute top-[726px] left-[204px] w-[606px] h-[211px] font-heading-02-title-64">
        <div className="absolute top-[0px] left-[0px] w-[291px] h-[61px]">
          <div className="absolute top-[0px] left-[0px] leading-[61px]">
            WE PROVIDE
          </div>
        </div>
        <div className="absolute top-[150px] left-[405px] text-17xl leading-[61px]">
          SOLUTION
        </div>
        <div className="absolute top-[57px] left-[40px] text-61xl leading-[106px] [text-shadow:1px_0_0_#040633,_0_1px_0_#040633,_-1px_0_0_#040633,_0_-1px_0_#040633]">
          <span>T</span>O<span>P-N</span>O<span>TCH</span>
        </div>
        <img
          className="absolute h-[31.47%] w-[10.25%] top-[9.48%] right-[0.48%] bottom-[59.05%] left-[89.27%] max-w-full overflow-hidden max-h-full object-contain"
          alt=""
          src="/vector.svg"
        />
      </div>
      <img
        className="absolute top-[68px] left-[68px] w-[202px] h-[54px]"
        alt=""
        src="/frame-8.svg"
      />
      <div className="absolute top-[68px] left-[1510px] flex flex-row items-start justify-start gap-6 text-base text-background">
        <div className="rounded-81xl bg-primary-1 h-[52px] overflow-hidden flex flex-row items-center justify-center py-4 pl-6 pr-7 box-border gap-2 cursor-pointer transition duration-300 ease-in-out hover:bg-text "
          onClick={() => {
            console.log("Become a Client clicked!");
          }}
        >
          <img
            className="w-6 relative h-6 overflow-hidden shrink-0"
            alt=""
            src="/add01.svg"
          />
          <div className="relative tracking-[0.02em] leading-[26px] no-underline"> {/* Added no-underline class */}
            Become a Client
          </div>

          <img
            className="w-6 relative h-6 overflow-hidden shrink-0 hidden"
            alt=""
            src="/placeholder.svg"
          />
        </div>

        <Button
          destructive={false}
          hierarchy="Primary"
          icon="Default"
          size="xl"
          state="Default"
          iconTrailing
          iconLeading={false}
          style={{ zIndex: 10 }}
          onClick={() => {
            console.log("Button clicked!");

          }}
        />
      </div>

      <GroupComponent />
      <div className="absolute top-[1419px] left-[66px] [filter:blur(10.3px)] bg-text w-[1920px] h-[1080px] hidden" />
      <div className="absolute top-[1419px] right-[66px] w-[1915px] h-[1080px] overflow-hidden hidden">
        <div className="absolute top-[calc(50%_-_2720px)] left-[calc(50%_-_1991.5px)] flex flex-row items-start justify-start">
          <img
            className="w-[2303.2px] relative h-[4606.3px]"
            alt=""
            src="/line.svg"
          />
          <img
            className="w-[2303.2px] relative h-[4606.3px] ml-[-2121px]"
            alt=""
            src="/line-1.svg"
          />
          <img
            className="w-[2303.2px] relative h-[4606.3px] ml-[-2121px]"
            alt=""
            src="/line-2.svg"
          />
          <img
            className="w-[2303.2px] relative h-[4606.3px] ml-[-2121px]"
            alt=""
            src="/line-3.svg"
          />
          <img
            className="w-[2303.2px] relative h-[4606.3px] ml-[-2121px]"
            alt=""
            src="/line-4.svg"
          />
          <img
            className="w-[2303.2px] relative h-[4606.3px] ml-[-2121px]"
            alt=""
            src="/line-5.svg"
          />
          <img
            className="w-[2303.2px] relative h-[4606.3px] ml-[-2121px]"
            alt=""
            src="/line-6.svg"
          />
          <img
            className="w-[2303.2px] relative h-[4606.3px] ml-[-2121px]"
            alt=""
            src="/line-7.svg"
          />
          <img
            className="w-[2303.2px] relative h-[4606.3px] ml-[-2121px]"
            alt=""
            src="/line-8.svg"
          />
          <img
            className="w-[2303.2px] relative h-[4606.3px] ml-[-2121px]"
            alt=""
            src="/line-9.svg"
          />
          <img
            className="w-[2303.2px] relative h-[4606.3px] ml-[-2121px]"
            alt=""
            src="/line-10.svg"
          />
          <img
            className="w-[2303.2px] relative h-[4606.3px] ml-[-2121px]"
            alt=""
            src="/line-11.svg"
          />
        </div>
      </div>
      <img
        className="absolute top-[931px] left-[-264px] w-[2288px] h-[1132.9px] hidden"
        alt=""
        src="/group-39745.svg"
      />
      <div className="absolute top-[142.8px] left-[262px] w-[175.2px] h-[175.2px]">
        <img
          className="absolute top-[22.6px] left-[22.6px] rounded-[50%] w-[130px] h-[130px] object-cover"
          alt=""
          src="/ellipse-2419@2x.png"
        />
        <div className="absolute top-[22.6px] left-[22.6px] [backdrop-filter:blur(4px)] rounded-[50%] bg-midnightblue w-[130px] h-[130px]" />
        <img
          className="absolute top-[52.2px] left-[52.7px] w-[73px] h-[72px]"
          alt=""
          src="/play-fill.svg"
        />
        <img
          className="absolute top-[0px] left-[0px] w-[175.2px] h-[175.2px] object-contain animate-spin-slow"
          alt=""
          src="/group-39761@2x.png"
        />

      </div>
      <div className="absolute top-[10974.7px] left-[160px] rounded-[32px] bg-text w-[1602px] h-[275px]" />
      <div className="absolute top-[10624px] left-[160px] text-61xl leading-[106px] font-heading-02-title-64 inline-block w-[805.5px]">
        <p className="m-0">FREQUENTLY ASKED</p>
        <p className="m-0">QUESTIONS</p>
      </div>
      <div className="absolute top-[11004.7px] left-[192px] w-[1543px] h-12 text-background">
        <div className="absolute top-[7.3px] left-[0px] leading-[37.4px] inline-block w-[957px]">
          What is a concept, and what does it include?
        </div>
        <img
          className="absolute top-[0px] left-[1499.9px] w-[43.1px] h-12 overflow-hidden"
          alt=""
          src="/minus.svg"
        />
      </div>
      <div className="absolute top-[11479px] left-[189px] w-[903px] h-[38px]">
        <div className="absolute top-[0px] left-[0px] leading-[37.4px] inline-block w-[903px]">{`What is a concept, and what does it `}</div>
      </div>
      <div className="absolute top-[11474px] left-[189.2px] w-[1553.1px] h-12">
        <div className="absolute top-[4.9px] left-[0px] leading-[37.4px]">
          What is a concept, and what does it include?
        </div>
        <img
          className="absolute top-[0px] left-[1510px] w-[43.1px] h-12 overflow-hidden"
          alt=""
          src="/plussignsquare.svg"
        />
      </div>
      <div className="absolute top-[11306px] left-[189.2px] w-[1553.1px] h-12">
        <div className="absolute top-[5.2px] left-[0px] leading-[37.4px]">
          What is a concept, and what does it include?
        </div>
        <img
          className="absolute top-[0px] left-[1510px] w-[43.1px] h-12 overflow-hidden hidden"
          alt=""
          src="/plussignsquare.svg"
        />
        <PlusSquare property1={Number("123")} />       </div>
      <div className="absolute top-[11647px] left-[189px] w-[903px] h-[38px]">
        <div className="absolute top-[0px] left-[0px] leading-[37.4px] inline-block w-[903px]">{`What is a concept, and what does it `}</div>
      </div>
      <div className="absolute top-[11642px] left-[189.2px] w-[1553.1px] h-12">
        <div className="absolute top-[4.5px] left-[0px] leading-[37.4px]">
          What is a concept, and what does it include?
        </div>
        <img
          className="absolute top-[0px] left-[1510px] w-[43.1px] h-12 overflow-hidden"
          alt=""
          src="/plussignsquare.svg"
        />
      </div>
      <img
        className="absolute top-[11581.7px] left-[189.2px] max-h-full w-[1547.7px]"
        alt=""
        src="/vector-4139.svg"
      />
      <img
        className="absolute top-[11581.7px] left-[189.2px] max-h-full w-[1547.7px]"
        alt=""
        src="/vector-4139.svg"
      />
      <img
        className="absolute top-[11414px] left-[189.2px] max-h-full w-[1547.7px]"
        alt=""
        src="/question-content.svg"
      />
      <img
        className="absolute top-[11749.3px] left-[189.2px] max-h-full w-[1547.7px]"
        alt=""
        src="/vector-4140.svg"
      />
      <div className="absolute top-[11077.4px] left-[192.2px] text-5xl tracking-[0.02em] leading-[47px] text-background inline-block w-[1322.4px]">
        Concept is an idea wrapped into a design. Depending on the complexity of
        the product, it’s either a 3-5 informational blocks (landing page), a
        2-5 of screens (mobile app), or a 2-primary screens (dashboard). If, to
        be recognized the idea requires animation — it can be added free of
        charge.
      </div>
      <div className="absolute top-[3759px] left-[160px] flex flex-col items-start justify-start gap-2 text-5xl text-primary-1">
        <div className="relative tracking-[0.02em] leading-[47px]">
          OUR PORTFOLIO
        </div>
        <div className="w-[1027px] relative text-61xl leading-[106px] font-heading-02-title-64 text-text inline-block">
          <p className="m-0">User-centered design</p>
          <p className="m-0">encourages productivity</p>
          <p className="m-0">and boosts revenue</p>
        </div>
      </div>
      <div className="absolute top-[8133px] left-[160px] flex flex-col items-start justify-start gap-2 text-5xl text-primary-1">
        <div className="relative tracking-[0.02em] leading-[47px]">
          OUR PORTFOLIO
        </div>
        <div className="w-[1027px] relative text-61xl leading-[106px] font-heading-02-title-64 text-text inline-block">
          <p className="m-0">User-centered design</p>
          <p className="m-0">encourages productivity</p>
          <p className="m-0">and boosts revenue</p>
        </div>
      </div>
      <div className="absolute  top-[1644px] left-[504px] text-53xl leading-[80px] font-heading-02-title-64 text-typography-500">
        User Experience
      </div>
      <div className="absolute top-[2342.7px] left-[669px] text-61xl leading-[106px] font-heading-02-title-64 text-accent [transform:_rotate(-90deg)] [transform-origin:0_0]">
        Development
      </div>
      <div className="absolute top-[2023px] left-[1168px] text-73xl leading-[131px] font-heading-02-title-64 text-text-gray-2 [transform:_rotate(-90deg)] [transform-origin:0_0]">
        Research
      </div>
      <div className="absolute top-[2071px] left-[823px] text-53xl leading-[80px] font-heading-02-title-64 text-typography-500">
        User Interface
      </div>
      <GroupComponent1 />
      <div className="absolute top-[11857px] left-[calc(50%_-_800px)] rounded-45xl bg-lavender w-[1600px] h-[1530px]" />
      <div className="absolute top-[12079px] left-[calc(50%_-_706px)] w-[1411px] h-[182px] text-53xl font-heading-02-title-64">
        <div className="absolute top-[0px] left-[calc(50%_-_705.5px)] leading-[80px]">
          LET’S BUILD THE FUTURE TOGETHER
        </div>
        <div className="absolute top-[116px] left-[calc(50%_-_132.5px)] rounded-[126.9px] bg-primary-1 h-[66px] overflow-hidden flex flex-row items-center justify-center py-[20.3px] pl-[30.5px] pr-[35.5px] box-border gap-[10.2px] text-xl text-background font-paragraph-06">
          <div className="rounded-81xl bg-primary-1 h-[52px] overflow-hidden flex flex-row items-center justify-center py-4 pl-6 pr-7 box-border gap-2 cursor-pointer transition duration-300 ease-in-out hover:bg-text"
            onClick={() => {
              console.log("Become a Client clicked!");
            }}
            style={{ textDecoration: 'none' }}
          >
            <img
              className="w-6 relative h-6 overflow-hidden shrink-0"
              alt=""
              src="/add01.svg"
            />
            <div className="relative tracking-[0.02em] leading-[26px] no-underline" style={{ textDecoration: 'none' }}>
              Become a Client
            </div>

            <img
              className="w-6 relative h-6 overflow-hidden shrink-0 hidden"
              alt=""
              src="/placeholder.svg"
            />
          </div>
        </div>
      </div>
      <div className="absolute top-[11925px] left-[calc(50%_-_719px)] w-[1423px] h-[54px] text-lg text-text-gray-2">
        <img
          className="absolute top-[0.6px] left-[calc(50%_-_81.8px)] w-[163px] h-[52.7px]"
          alt=""
          src="/frame-8-1.svg"
        />
        <div className="absolute top-[0px] left-[0px] tracking-[0.02em] leading-[27px] inline-block w-[109.1px]">
          Get in touch right now
        </div>
        <div className="absolute top-[0px] left-[1284px] tracking-[0.02em] leading-[27px] text-right inline-block w-[139px]">
          Available for new projects
        </div>
      </div>
      <div className="absolute top-[12329px] left-[659px] w-[591px] h-[104px] text-center">
        <div className="absolute top-[0px] left-[0px] w-[591px] h-[104px]">
          <div className="absolute top-[66px] left-[116px] w-[359px] h-[38px]">
            <div className="absolute top-[0px] left-[0px] w-[359px] h-[38px]">
              <div className="absolute top-[0px] left-[0px] w-[359px] h-[38px]">
                <div className="absolute top-[0px] left-[0px] leading-[37.4px]">
                  hello@flaidex.com
                </div>
              </div>
            </div>
          </div>
          <div className="absolute top-[0px] left-[calc(50%_-_295.5px)] leading-[37.4px] text-text-gray-2">
            Hate forms? Drop us a line at
          </div>
        </div>
      </div>
      <div className="absolute top-[12541px] left-[calc(50%_-_800px)] rounded-45xl bg-text w-[1600px] h-[846px]" />
      <GroupComponent2 />
      <div className="absolute top-[12684px] left-[241px] w-[272px] h-[92px] text-xl text-background">
        <div className="absolute top-[0px] left-[0px] tracking-[0.02em] leading-[32.4px]">
          Call
        </div>
        <div className="absolute top-[45px] left-[0px] w-[272px] h-[47px] text-5xl">
          <div className="absolute top-[0px] left-[36px] tracking-[0.02em] leading-[47px]">
            +1 (859) 308-3098
          </div>
          <img
            className="absolute top-[12px] left-[0px] w-6 h-6 overflow-hidden"
            alt=""
            src="/call.svg"
          />
        </div>
      </div>
      <div className="absolute top-[12684px] left-[659px] w-[155px] h-[92px] text-xl text-background">
        <div className="absolute top-[0px] left-[0px] tracking-[0.02em] leading-[32.4px]">
          Legal Address
        </div>
        <div className="absolute top-[45px] left-[0px] w-[155px] h-[47px] text-5xl">
          <div className="absolute top-[0px] left-[0px] tracking-[0.02em] leading-[47px]">
            Torrance, CA
          </div>
        </div>
      </div>
      <div className="absolute top-[5081px] left-[160px] w-[1600px] h-[817px] text-17xl font-heading-02-title-64">
        <div className="absolute top-[0px] left-[0px] w-[776.8px] h-[745.7px] flex flex-col items-start justify-start gap-5">
          <img
            className="w-[776.8px] relative max-w-full overflow-hidden h-[561.4px] shrink-0 object-cover hidden"
            alt=""
            src="/frame-39812@2x.png"
          />
          <Thumbnail property1="default" previewImage="/frame-39812-2@2x.png" />
          <div className="self-stretch flex flex-row items-center justify-start gap-[52px]">
            <div className="flex-1 flex flex-col items-start justify-start gap-[13.5px]">
              <div className="self-stretch relative leading-[52px]">
                <p className="m-0">Fitbuddy - a fitness app</p>
                <p className="m-0">for lifestyle</p>
              </div>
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
            <SecondaryButton
              property1="Default"
              secondaryButtonHeight="unset"
            />
          </div>
        </div>
        <div className="absolute top-[84px] left-[823px] w-[777px] h-[733px] flex flex-col items-start justify-start gap-5">
          <img
            className="w-[777px] relative max-w-full overflow-hidden h-[561.4px] shrink-0 object-cover hidden"
            alt=""
            src="/frame-398121@2x.png"
          />
          <Thumbnail property1="default" previewImage="/frame-39812-3@2x.png" />
          <div className="self-stretch flex flex-row items-center justify-start gap-[52px]">
            <div className="flex-1 flex flex-col items-start justify-start gap-[13.5px]">
              <div className="self-stretch relative leading-[52px]">
                <p className="m-0">Fitbuddy - a fitness app</p>
                <p className="m-0">for lifestyle</p>
              </div>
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
            <SecondaryButton
              property1="Default"
              secondaryButtonHeight="unset"
            />
          </div>
        </div>
      </div>
      <div className="absolute top-[9455px] left-[160px] w-[1600px] h-[817px] text-17xl font-heading-02-title-64">
        <div className="absolute top-[0px] left-[0px] w-[776.8px] h-[745.7px] flex flex-col items-start justify-start gap-5">
          <img
            className="w-[776.8px] relative max-w-full overflow-hidden h-[561.4px] shrink-0 object-cover hidden"
            alt=""
            src="/frame-39812@2x.png"
          />
          <Thumbnail property1="default" previewImage="/frame-39812-2@2x.png" />
          <div className="self-stretch flex flex-row items-center justify-start gap-[52px]">
            <div className="flex-1 flex flex-col items-start justify-start gap-[13.5px]">
              <div className="self-stretch relative leading-[52px]">
                <p className="m-0">Fitbuddy - a fitness app</p>
                <p className="m-0">for lifestyle</p>
              </div>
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
            <SecondaryButton
              property1="Default"
              secondaryButtonHeight="unset"
            />
          </div>
        </div>
        <div className="absolute top-[84px] left-[823px] w-[777px] h-[733px] flex flex-col items-start justify-start gap-5">
          <img
            className="w-[777px] relative max-w-full overflow-hidden h-[561.4px] shrink-0 object-cover hidden"
            alt=""
            src="/frame-398121@2x.png"
          />
          <Thumbnail property1="default" previewImage="/frame-39812-3@2x.png" />
          <div className="self-stretch flex flex-row items-center justify-start gap-[52px]">
            <div className="flex-1 flex flex-col items-start justify-start gap-[13.5px]">
              <div className="self-stretch relative leading-[52px]">
                <p className="m-0">Fitbuddy - a fitness app</p>
                <p className="m-0">for lifestyle</p>
              </div>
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
            <SecondaryButton
              property1="Default"
              secondaryButtonHeight="unset"
            />
          </div>
        </div>
      </div>
      <div className="absolute top-[5946px] left-[160px] w-[1600px] h-[817px] text-17xl font-heading-02-title-64">
        <div className="absolute top-[0px] left-[0px] w-[776.8px] h-[745.7px] flex flex-col items-start justify-start gap-5">
          <img
            className="w-[776.8px] relative max-w-full overflow-hidden h-[561.4px] shrink-0 object-cover hidden"
            alt=""
            src="/frame-39812@2x.png"
          />
          <Thumbnail property1="default" previewImage="/frame-39812-4@2x.png" />
          <div className="self-stretch flex flex-row items-center justify-start gap-[52px]">
            <div className="flex-1 flex flex-col items-start justify-start gap-[13.5px]">
              <div className="self-stretch relative leading-[52px]">
                <p className="m-0">Fitbuddy - a fitness app</p>
                <p className="m-0">for lifestyle</p>
              </div>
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
            <SecondaryButton
              property1="Default"
              secondaryButtonHeight="unset"
            />
          </div>
        </div>
        <div className="absolute top-[84px] left-[823px] w-[777px] h-[733px] flex flex-col items-start justify-start gap-5">
          <img
            className="w-[777px] relative max-w-full overflow-hidden h-[561.4px] shrink-0 object-cover hidden"
            alt=""
            src="/frame-398121@2x.png"
          />
          <Thumbnail property1="default" previewImage="/frame-39812-5@2x.png" />
          <div className="self-stretch flex flex-row items-center justify-start gap-[52px]">
            <div className="flex-1 flex flex-col items-start justify-start gap-[13.5px]">
              <div className="self-stretch relative leading-[52px]">
                <p className="m-0">Fitbuddy - a fitness app</p>
                <p className="m-0">for lifestyle</p>
              </div>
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
            <SecondaryButton
              property1="Default"
              secondaryButtonHeight="unset"
            />
          </div>
        </div>
      </div>
      <TertiaryButton property1="Frame 39820" />
      <FullCircle property1="initial" />
      <div className="absolute top-[425px] left-[1644px] text-base tracking-[0.02em] leading-[26px] text-typography-300">
        Stay In Touch
      </div>
      <Hover
        property1="Neutral"
        dribbble="/dribbble.svg"
        dribbble1="Dribbble"
      />
      <Hover
        property1="Neutral"
        dribbble="/behance02.svg"
        dribbble1="Behance"
        hoverWidth="101px"
        dribbbleColor="#172b4d"
        dribbbleWidth="unset"
        hoverTop="501px"
      />
      <Hover
        property1="Neutral"
        dribbble="/linkedin01.svg"
        dribbble1="Linkedin"
        hoverWidth="101px"
        dribbbleColor="#172b4d"
        dribbbleWidth="unset"
        hoverTop="542px"
      />
      <Hover
        property1="Neutral"
        dribbble="/instagram.svg"
        dribbble1="Instagram"
        hoverWidth="116px"
        dribbbleColor="#172b4d"
        dribbbleWidth="unset"
        hoverTop="583px"
      />
      <Hover
        property1="Neutral"
        dribbble="/facebook01.svg"
        dribbble1="Facebook"
        hoverWidth="116px"
        dribbbleColor="#172b4d"
        dribbbleWidth="unset"
        hoverTop="624px"
      />
      <div className="absolute top-[2521.5px] left-[calc(50%_-_959.6px)] w-[1919.6px] h-[782.1px] hidden">
        <div className="absolute top-[638px] left-[calc(50%_-_830.3px)] [filter:blur(500px)] bg-primary-1 w-[1580.4px] h-[274.6px] [transform:_rotate(-10deg)] [transform-origin:0_0] opacity-[0.32]" />
        <div className="absolute top-[133.8px] left-[calc(50%_-_959.8px)] [filter:blur(500px)] bg-accent w-[1580.4px] h-[243.2px] [transform:_rotate(-4.9deg)] [transform-origin:0_0] opacity-[0.32]" />
      </div>
      <div className="absolute top-[4216px] left-[160px] w-[1600px] h-[817px] text-17xl font-heading-02-title-64">
        <div className="absolute top-[0px] left-[0px] w-[776.8px] h-[745.7px] flex flex-col items-start justify-start gap-5">
          <img
            className="w-[776.8px] relative max-w-full overflow-hidden h-[561.4px] shrink-0 object-cover hidden"
            alt=""
            src="/frame-39812@2x.png"
          />
          <Thumbnail property1="default" previewImage="/frame-398122@2x.png" />
          <div className="self-stretch flex flex-row items-center justify-start gap-[52px]">
            <div className="flex-1 flex flex-col items-start justify-start gap-[13.5px]">
              <div className="self-stretch relative leading-[52px]">
                <p className="m-0">Fitbuddy - a fitness app</p>
                <p className="m-0">for lifestyle</p>
              </div>
              <div className="flex flex-row items-start justify-start gap-[17.9px]">
                <Badge
                  color="Gray"
                  icon={false}
                  outline={false}
                  size="sm"
                  tagName="Lifestyle"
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
            <SecondaryButton property1="Default" />
          </div>
        </div>
        <div className="absolute top-[84px] left-[823px] w-[777px] h-[733px] flex flex-col items-start justify-start gap-5">
          <img
            className="w-[777px] relative max-w-full overflow-hidden h-[561.4px] shrink-0 object-cover hidden"
            alt=""
            src="/frame-398121@2x.png"
          />
          <Thumbnail property1="default" previewImage="/frame-39812-1@2x.png" />
          <div className="self-stretch flex flex-row items-center justify-start gap-[52px]">
            <div className="flex-1 flex flex-col items-start justify-start gap-[13.5px]">
              <div className="self-stretch relative leading-[52px]">
                <p className="m-0">Fitbuddy - a fitness app</p>
                <p className="m-0">for lifestyle</p>
              </div>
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
            <SecondaryButton
              property1="Default"
              secondaryButtonHeight="unset"
            />
          </div>
        </div>
      </div>
      <div className="absolute top-[8590px] left-[160px] w-[776.8px] h-[745.7px] flex flex-col items-start justify-start gap-5 text-17xl font-heading-02-title-64">
        <img
          className="w-[776.8px] relative max-w-full overflow-hidden h-[561.4px] shrink-0 object-cover hidden"
          alt=""
          src="/frame-39812@2x.png"
        />
        <Thumbnail property1="default" previewImage="/frame-398122@2x.png" />
        <div className="self-stretch flex flex-row items-center justify-start gap-[52px]">
          <div className="flex-1 flex flex-col items-start justify-start gap-[13.5px]">
            <div className="self-stretch relative leading-[52px]">
              <p className="m-0">Fitbuddy - a fitness app</p>
              <p className="m-0">for lifestyle</p>
            </div>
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
          <SecondaryButton property1="Default" secondaryButtonHeight="unset" />
        </div>
      </div>
      <div className="absolute top-[8674px] left-[983px] w-[777px] h-[733px] flex flex-col items-start justify-start gap-5 text-17xl font-heading-02-title-64">
        <img
          className="w-[777px] relative max-w-full overflow-hidden h-[561.4px] shrink-0 object-cover hidden"
          alt=""
          src="/frame-398121@2x.png"
        />
        <Thumbnail property1="default" previewImage="/frame-39812-1@2x.png" />
        <div className="self-stretch flex flex-row items-center justify-start gap-[52px]">
          <div className="flex-1 flex flex-col items-start justify-start gap-[13.5px]">
            <div className="self-stretch relative leading-[52px]">
              <p className="m-0">Fitbuddy - a fitness app</p>
              <p className="m-0">for lifestyle</p>
            </div>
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
          <SecondaryButton property1="Default" secondaryButtonHeight="unset" />
        </div>
      </div>
      <FrameComponent1 />
      <FrameComponent />
      <div className="absolute top-[67px] left-[643px] backdrop-blur-xl rounded-[28px] bg-gradient-to-r from-gray-200/50 via-gray-200/30 to-gray-200/50 border-gray1 border border-solid box-border h-14 overflow-hidden flex items-center justify-start py-0.5 px-1 gap-3 text-sm text-black">
        <a href="#services" className="w-[120px] rounded-81xl bg-text h-12 flex items-center justify-center py-2 px-4 hover:bg-text hover:text-white transition no-underline text-black">
          <div className="flex items-center gap-1 text-white">
            <b>Services</b>
            <img src="/arrowupright01.svg" alt="Arrow Icon" className="w-6 h-6" />
          </div>
        </a>

        <div className="flex items-center gap-1 text-center text-base">
          <a href="#projects" className="w-[120px] rounded-81xl py-2 px-4 hover:bg-text hover:text-white transition no-underline flex items-center justify-center text-black">
            <span className="tracking-wide leading-6">Our Project</span>
          </a>

          <a href="#about" className="w-[120px] rounded-81xl py-2 px-4 hover:bg-text hover:text-white transition no-underline flex items-center justify-center text-black">
            <span className="tracking-wide leading-6">About Us</span>
          </a>

          <a href="#blog" className="w-[100px] rounded-81xl py-2 px-4 hover:bg-text hover:text-white transition no-underline flex items-center justify-center text-black">
            <span className="tracking-wide leading-6">Blog</span>
          </a>
        </div>
      </div>

    </div>
  );
};

export default Home;
