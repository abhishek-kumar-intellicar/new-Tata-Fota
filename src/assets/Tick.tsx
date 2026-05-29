import React from "react";

interface SVGProps {
  fill?: string;
  width?: string;
  height?: string;
}
const Tick: React.FC<SVGProps> = ({ fill, width, height }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={width ? width : "18"}
      height={height ? height : "18"}
      viewBox="0 0 18 18"
      fill="none"
    >
      <path
        d="M14.7367 5.53076L7.74638 12.521C7.46586 12.8016 7.32561 12.9418 7.16387 12.9944C7.02161 13.0406 6.86836 13.0406 6.7261 12.9944C6.56437 12.9418 6.42411 12.8016 6.1436 12.521L3.40332 9.78076"
        stroke={fill ? fill : "white"}
        stroke-width="1.85816"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  );
};

export default Tick;
