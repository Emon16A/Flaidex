import PropTypes from "prop-types";

const Thumbnail = ({ className = "", property1 = "default", previewImage }) => {
  return (
    <div
      className={`w-[776.7px] flex flex-col items-start justify-start ${className}`}
      data-property1={property1}
    >
      <img
        className="self-stretch relative rounded-2xl-5 max-w-full overflow-hidden h-[561.4px] shrink-0 object-cover"
        alt=""
        src={previewImage}
      />
    </div>
  );
};

Thumbnail.propTypes = {
  className: PropTypes.string,
  previewImage: PropTypes.string,

  /** Variant props */
  property1: PropTypes.number,
};

export default Thumbnail;
