import { useMemo } from "react";
import ButtonSimpleAnimations from "./ButtonSimpleAnimations";
import PropTypes from "prop-types";

const SecondaryButton = ({
  className = "",
  property1 = "Default",
  secondaryButtonHeight,
}) => {
  const secondaryButtonStyle = useMemo(() => {
    return {
      height: secondaryButtonHeight,
    };
  }, [secondaryButtonHeight]);

  return (
    <div
      className={`flex flex-col items-center justify-center text-left text-base text-background font-paragraph-06 ${className}`}
      data-property1={property1}
      style={secondaryButtonStyle}
    >
      <ButtonSimpleAnimations
        animationType="Slide Side"
        radius={0}
        state="Normal"
        style="Fill"
      />
    </div>
  );
};

SecondaryButton.propTypes = {
  className: PropTypes.string,

  /** Variant props */
  property1: PropTypes.number,

  /** Style props */
  secondaryButtonHeight: PropTypes.string,
};

export default SecondaryButton;
