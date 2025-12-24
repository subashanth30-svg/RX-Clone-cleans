import React from "react";
import PropTypes from "prop-types";

/** Thin arrow with wider and smaller V-head */
const ThinArrow = ({
  className = "",
  color = "currentColor",
  strokeWidth = 1,
  width = 40,      // shaft length
  height = 100,     // SVG height
  headSize = 4,    // smaller backward length of arrowhead
  headAngle = 80,  // wider V-head angle in degrees
  angle = 25,      // rotation of the whole arrow
}) => {
  const centerY = height / 2;
  const rad = (headAngle / 2) * (Math.PI / 180); // half of the V angle in radians
  const headHeight = 2 * headSize * Math.tan(rad);

  return (
    <svg
      className={className}
      width={width + headSize + 2}
      height={height}
      viewBox={`0 0 ${width + headSize + 2} ${height}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g transform={`rotate(${angle}, ${(width + headSize + 2) / 2}, ${centerY})`}>
        {/* Shaft */}
        <line
          x1={0}
          y1={centerY}
          x2={width}
          y2={centerY}
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
        />

        {/* Smaller, more open V-head */}
        <line
          x1={width}
          y1={centerY}
          x2={width - headSize}
          y2={centerY - headHeight / 2}
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
        />
        <line
          x1={width}
          y1={centerY}
          x2={width - headSize}
          y2={centerY + headHeight / 2}
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
};

ThinArrow.propTypes = {
  className: PropTypes.string,
  color: PropTypes.string,
  strokeWidth: PropTypes.number,
  width: PropTypes.number,
  height: PropTypes.number,
  headSize: PropTypes.number,
  headAngle: PropTypes.number,
  angle: PropTypes.number,
};

export default ThinArrow;
