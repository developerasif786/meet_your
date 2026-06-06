import React from "react";
import twetar from "./img/tawetar.png";
function SliderProps(props) {
  return (
    <>
      <div className="border border-[#2E2F35] rounded-2xl p-8.5 w-100 h-[238px]">
        <div className="flex justify-between items-center">
          <div className="flex gap-4 items-center">
            <img
              src={props.img}
              alt="img"
              className="size-16 object-contain bg-amber-900 rounded-full"
            />
            <div className="">
              <p className="heading9 ">{props.p1}</p>
              <p className="heading9 ">{props.p2}</p>
            </div>
          </div>
          <img src={twetar} alt="" className="size-8 object-contain" />
        </div>
        <p className="heading8 mt-4 w-[80%] ">{props.p3}</p>
      </div>
    </>
  );
}

export default SliderProps;
