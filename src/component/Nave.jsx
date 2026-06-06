import React from "react";
import Button from "./Button";
import postlogo from "./img/postlogo.png";
import downero from "./img/downero.png";
function Nave() {
  return (
    <>
      <div className="bg-[#E0F8F2] h-3"></div>
      {/* main container  */}
      <div className="sm:hidden">
        <div className="flex justify-between items-center py-4 px-4">
          <img src={postlogo} alt="logo" className="w-[162px] h-5" />
          <Button name="Login" className="!bg-[#FFFFFF] !text-[#2E2F35]" />
        </div>
      </div>
      <div className="sm:block hidden">
        <div className="flex justify-between items-center h-[65px] pt-6 px-[75px]">
          <img src={postlogo} alt="logo" className="w-[162px] h-5" />
          <div className="flex gap-10">
            <ul className="flex gap-10 items-center">
              <li className="heading8 flex gap-2.5 items-center">
                Resources
                <img
                  src={downero}
                  alt="downero"
                  className="w-2.5 h-1.5 object-contain"
                />
              </li>
              <li className="heading8">Success stories</li>
              <li className="heading8 flex gap-2.5 items-center">
                Company
                <img
                  src={downero}
                  alt="downero"
                  className="w-2.5 h-1.5 object-contain"
                />
              </li>
              <li className="heading8 ">Pricing</li>
            </ul>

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

export default Nave;
