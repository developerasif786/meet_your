import React from "react";
import letest1 from "./img/letest1.png";
import letest2 from "./img/letest2.png";
import letest3 from "./img/letest3.png";
function Latest() {
  return (
    <>
      <div className="bg-[#F3FAFA] w-full sm:py-24 sm:px-19 py-10 px-4 ">
        <p className="heading3 text-center">
          Latest trends &
          <span className="heading2 sm:!text-[63px]">insights</span>
        </p>
        {/* img main container  */}
        <div className="w-full flex flex-col sm:flex-row gap-7 justify-between mt-18.5">
          {/* 1  */}
          <div className="w-fit">
            <img
              src={letest1}
              alt="img"
              className="w-100 h-[272px] object-fill"
            />
            <p className="heading6 sm:w-87 !text-[26px] mt-5">
              3 Low-Cost Campaigns You Must Run to Win BFCM
            </p>
          </div>
          {/* 2  */}
          <div className="">
            <img
              src={letest2}
              alt="img"
              className="w-100 h-[272px] object-fill"
            />
            <p className="heading6 sm:w-85 !text-[26px] mt-5">
              Postcard Marketing: The Definitive Guide to High ROI [2022]
            </p>
          </div>
          {/* 3  */}
          <div className="">
            <img
              src={letest3}
              alt="img"
              className="w-100 h-[272px] object-fill"
            />
            <p className="heading6 sm:w-90 sm:!text-[26px] mt-5">
              The Ultimate Guide to Thank You Notes for Ecommerce
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

export default Latest;
