import PropTypes from "prop-types";

const FullCircle = ({ className = "", property1 = "initial" }) => {
  return (
    <div
      className={`absolute top-[10624px] left-[1500px] w-[304px] h-72 ${className}`}
      data-property1={property1}
    >
      <div className="absolute h-[74.17%] w-[70.26%] top-[12.92%] right-[14.9%] bottom-[12.92%] left-[14.84%] rounded-full bg-gray" />

      <div className="absolute h-[94.58%] w-[89.57%] top-[2.67%] right-[5.23%] bottom-[2.74%] left-[5.2%]">
        <img
          className="absolute h-[32.38%] w-[28.57%] top-[33.81%] right-[35.73%] bottom-[33.81%] left-[35.7%] max-w-full overflow-hidden max-h-full"
          alt="Logo"
          src="/logo.svg"
        />
        <img
          className="absolute h-full w-full top-0 right-0 bottom-0 left-0 max-w-full overflow-hidden max-h-full object-contain animate-spin-slow"
          alt="Rotating Circle"
          src="/text-circle@2x.png"
        />
      </div>
    </div>
  );
};

FullCircle.propTypes = {
  className: PropTypes.string,
  property1: PropTypes.number,
};

export default FullCircle;
