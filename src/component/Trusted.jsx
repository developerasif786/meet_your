import React from "react";
import trust1 from "./img/trust1.png";
import trust2 from "./img/trust2.png";
import trust3 from "./img/trust3.png";
import trust4 from "./img/trust4.png";
function Trusted() {
  return (
    <>
      <div className="sm:px-[75px] sm:py-25 px-4 py-10 flex flex-col items-center">
        <p className="heading3 sm:w-160 text-center">
          Trusted by thousands of top DTC
          <span className="heading2 !text-[62px] !tracking-[-7px]">
            brands.
          </span>
        </p>
        <div className="flex flex-col sm:flex-row gap-5 items-center sm:justify-between mt-[58px] w-full">
          <img
            src={trust1}
            alt="img"
            className="w-[284px] h-[250px] object-fill"
          />
          <img
            src={trust2}
            alt="img"
            className="w-[284px] h-[250px] object-fill"
          />
          <img
            src={trust3}
            alt="img"
            className="w-[284px] h-[250px] object-fill"
          />
          <img
            src={trust4}
            alt="img"
            className="w-[284px] h-[250px] object-fill"
          />
        </div>
      </div>
    </>
  );
}

export default Trusted;
