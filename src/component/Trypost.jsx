import React from "react";
import dog from "./img/dog.png";
import starF from "./img/starF.png";
import Button from "./Button";

function Trypost() {
  return (
    <>
      <div className="bg-[#FF6D2C] flex flex-col sm:flex-row justify-between sm:px-19 px-4 pt-10 sm:pt-0">
        <div className=" flex flex-col justify-center">
          <p className="heading1 !text-[#FFFFFF]">Try PostPilot Risk-Free</p>
          <p className="heading7 !text-[#FFFFFF] sm:w-130 mt-5">
            No contracts. No commitments. Guaranteed results.*
          </p>
          <div className="flex gap-10 items-center w-fit mt-12 mb-7.5">
            <Button
              name="GET STARTED"
              className="px-11 py-5.5 !text-black !bg-[#FFFFFF]"
            />
            <div className="">
              <div className="flex gap-1.5 ">
                <img src={starF} alt="star" className="size-5 object-contain" />
                <img src={starF} alt="star" className="size-5 object-contain" />
                <img src={starF} alt="star" className="size-5 object-contain" />
                <img src={starF} alt="star" className="size-5 object-contain" />
                <img src={starF} alt="star" className="size-5 object-contain" />
              </div>
              <p className="heading8 text-center !text-[#FFFFFF]">
                5.0 Shopify Rating
              </p>
            </div>
          </div>
          <p className="heading10 text-[#FFFFFF]">
            * for qualified brands with over $1m annual Shopify revenue.
          </p>
        </div>
        <img
          src={dog}
          alt="img"
          className="sm:w-149 sm:h-150 w-100 object-fill "
        />
      </div>
    </>
  );
}

export default Trypost;
