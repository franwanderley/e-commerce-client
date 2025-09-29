import { SVGProps } from "react";

export const Menu = (svgProps: SVGProps<SVGSVGElement>) => (
   <svg
      className="h-7 w-7"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      {...svgProps}
   >
      <path
         strokeLinecap="round"
         strokeLinejoin="round"
         strokeWidth="2"
         d="M4 6h16M4 12h16m-7 6h7"
      />
   </svg>
);