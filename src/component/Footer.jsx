import React from "react";
import eco from "./img/eco.png";
import Button from "./Button";
import postlogo from "./img/postlogo.png";

function Footer() {
  return (
    <>
      <div className=" bg-[#FFFFFF] px-4 pt-10 pb-0 sm:px-19 sm:pt-24 sm:pb-12">
        {/* top container  */}
        <div className="flex flex-wrap sm:flex-nowrap justify-between">
          {/* 1  */}
          <div className="w-full sm:w-[25%] pb-10 sm:pb-0">
            <img src={eco} alt="img logo" className="size-28 object-contain" />
            <p className="heding9 mt-6">
              Our paper is sourced from FSC-certified mills. We plant enough
              trees to more than double our paper usage.
            </p>
          </div>
          {/* 2  */}

          <div className="">
            <p className="heding8 !font-bold">Company</p>
            <p className="heding8">About us</p>
            <p className="heding8">Partner program</p>
            <p className="heding8">Career</p>
            <p className="heding8">Contact us</p>
            <p className="heding8">Privacy Policy</p>
          </div>
          {/* 3  */}
          <div className="">
            {/* <p className="heding8"></p> */}
            <p className="heding8 mt-6.5">Pricing</p>
            <p className="heding8">Reviews</p>
            <p className="heding8">Direct Mail Academy</p>
            <p className="heding8">Success stories</p>
            <p className="heding8">Terms & conditions</p>
          </div>
          {/* 4  */}
          <div className="mt-5 sm:mt-0">
            <p className="heding8 !font-bold">Contact</p>
            <p className="heding8">support@postpilot.com</p>
            <p className="heding8">
              Printed with ❤️️️ at our facility in South Carolina.
            </p>
          </div>
        </div>
        {/* botom container  */}
        <div
          className="flex flex-col sm:flex-row justify-between items-center sm:h-[145px]
           border-t border-gray-300 sm:mt-24 mt-10 sm:py-0 py-10">
          <div className="">
            <img src={postlogo} alt="logo" className="w-[162px] h-5" />
            <p className="heding8 mt-2">
              © 2022 PostPilot, Inc. All rights reserved.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-10 pt-5 sm:pt-0">
            {/* btn conteainer  */}
            <div className="flex gap-4">
              <Button name="Login" className="!bg-[#FFFFFF] !text-[#2E2F35]" />
              <Button name="Create free account" />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Footer;
