import PropTypes from "prop-types";
import PlusSignSquare from "./PlusSignSquare";

const PlusSquare = ({ className = "", property1 = "Default" }) => {
  return (
    <div
      className={`absolute top-[0px] left-[1510px] w-[43.1px] h-12 ${className}`}
      data-property1={property1}
    >
      <PlusSignSquare style="Stroke" type="Rounded" />
    </div>
  );
};

PlusSquare.propTypes = {
  className: PropTypes.string,
  property1: PropTypes.oneOfType([PropTypes.string, PropTypes.number]), // Fixed the extra comma here
};

export default PlusSquare;
