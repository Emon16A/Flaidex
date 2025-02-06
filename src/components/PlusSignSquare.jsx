import PropTypes from "prop-types";

const PlusSignSquare = ({
  className = "",
  style = "Stroke",
  type = "Rounded",
}) => {
  return (
    <div
      className={`absolute h-full w-full top-[0%] right-[0%] bottom-[0%] left-[0%] overflow-hidden ${className}`}
      data-style={style}
      data-type={type}
    >
      <img
        className="absolute h-[79.17%] w-[79.12%] top-[10.42%] right-[10.44%] bottom-[10.42%] left-[10.44%] max-w-full overflow-hidden max-h-full"
        alt=""
        src="/elements.svg"
      />
    </div>
  );
};

PlusSignSquare.propTypes = {
  className: PropTypes.string,

  /** Variant props */
  style: PropTypes.number,
  type: PropTypes.number,
};

export default PlusSignSquare;
