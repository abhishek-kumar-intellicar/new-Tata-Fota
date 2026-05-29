import React from "react";
interface SVGProps {
  fill?: string;
  width?: string;
  height?: string;
}

const Arrow: React.FC<SVGProps> = ({ fill, width, height }) => {
  return (
    <svg
      width={width ? width : "25"}
      height={height ? height : "24"}
      viewBox="0 0 25 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M18.5781 15L12.5781 8.99988L6.57812 15"
        stroke={fill ? fill : "#152635"}
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  );
};

export default Arrow;
