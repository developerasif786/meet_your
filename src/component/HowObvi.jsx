import React from "react";
import Button from "./Button";
import obvi from "./img/obvi.png";
import howimg1 from "./img/howimg1.png";
import howimg2 from "./img/howimg2.png";
import howimg3 from "./img/howimg3.png";
import howimg4 from "./img/howimg4.png";

function HowObvi() {
  return (
    <>
      <div className="flex flex-col sm:flex-row justify-between bg-[#EEECFF] sm:py-22.5 sm:px-19  py-10 px-4 ">
        {/* left  */}
        <div className="sm:w-[48%]">
          <img
            src={howimg1}
            alt="img"
            className="sm:size-153 size-90 object-fill"
          />
        </div>
        {/* right  */}
        <div className="sm:w-[48%] pt-5 sm:pt-0">
          <p className="heading3">
            How{" "}
            <span className="heading2 !text-[63px] text-[#009387]Obvi">
              Obvi
            </span>{" "}
            Drives Profits with Hands-Off Postcard Campaigns
          </p>
          <p className="heading7 w-[95%] mt-9">
            The 🚀 supplements brand wanted to offset high ad costs and reach
            dormant customers. They scored 1000%+ ROIs.
          </p>
          <div className="flex justify-between mt-12">
            {/* 1  */}
            <div className="">
              <p className="heading5">1468%</p>
              <p className="heading9">ROI</p>
            </div>
            {/* 2  */}
            <div className="">
              <p className="heading5">8.59%</p>
              <p className="heading9">Conversion Rate</p>
            </div>
            {/* 3  */}
            <div className="">
              <p className="heading5">$73,457</p>
              <p className="heading9">Sales Generated</p>
            </div>
          </div>
          <Button
            name="Read Case study"
            className="px-11 py-5.5 mt-12 !text-black !bg-[#FFFFFF]"
          />
          <div className="flex flex-wrap sm:flex-nowrap justify-between mt-12">
            <img
              src={obvi}
              alt="img"
              className="w-[90px] h-[43px] pb-4 object-fill"
            />
            <img
              src={howimg2}
              alt="img"
              className="w-[190px] h-[53px] object-fill"
            />
            <img
              src={howimg3}
              alt="img"
              className="w-[115px] h-[53px] object-fill"
            />
            <img
              src={howimg4}
              alt="img"
              className="w-[213px] h-[53px] object-fill"
            />
          </div>
        </div>
      </div>
    </>
  );
}

export default HowObvi;
