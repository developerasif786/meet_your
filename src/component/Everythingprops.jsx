import React from "react";

function Everythingprops(props) {
  return (
    <>
      <div className={`${props.className} w-95 h-126.5 p-10 rounded-[13px]`}>
        <img src={props.img} alt="img" className="object-fill" />
        <p className="heading6 mt-12 text-center">{props.p1}</p>
        <p className="heading8 mt-2 text-center">{props.p2}</p>
      </div>
    </>
  );
}

export default Everythingprops;
