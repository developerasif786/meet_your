import React from "react";
import Button from "./Button";
import Slider from "./Slider";

function Postslider() {
  return (
    <>
      <div className="bg-[#FFFFFF] sm:py-19 py-10">
        <p className="heading3 text-center">
          PostPilot is 🔥 for
          <span className="heading2 !tracking-[-15px] !text-[#009387] !text-[63px]">
            DTC
          </span>
        </p>
        <div className="">
          <Slider />
        </div>
        <div className="text-center">
          <Button name="it RISK-free" className="py-5.5 px-16" />
        </div>
      </div>
    </>
  );
}

export default Postslider;
