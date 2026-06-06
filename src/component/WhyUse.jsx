import React from "react";
import why90 from "./img/why90.png";
function WhyUse() {
  return (
    <>
      <div className="bg-[#E0F8F2] flex flex-col items-center sm:py-25 py-10">
        <p className="heading3  sm:w-150 text-center">
          Why use direct mail? It
          <span className="heading2 !text-[63px]"> works</span> like crazy.
        </p>
        <div className="flex flex-col gap-10 sm:gap-0 sm:flex-row  justify-between sm:items-end items-center w-full sm:px-50 mt-[58px] py-10 sm:py-0">
          <div className="">
            <p className="heading3 text-center ">28X</p>
            <p className="heading9 w-55 text-center">
              Higher response rate than email & digital
            </p>
          </div>
          <div className="">
            <img
              src={why90}
              alt="img"
              className="w-[228px] h-[201px] object-fill"
            />
            <p className="heading9 text-center">Your messages get read</p>
          </div>
          <div className="w-fit">
            <p className="heading3">17 Days</p>
            <p className="heading9 w-55 text-center">
              Lifespan of a postcard vs. seconds for email or SMS
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

export default WhyUse;
