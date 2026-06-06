import React from "react";
import docoma1 from "./img/docoma1.png";
function POstpilotprops(props) {
    return (
        <>
        <div className="border border-[#D1C7BE] rounded-2xl w-fit p-8.5">
            <img src={docoma1} alt="" className="size-8.5 object-contain relative bottom-12" />
            <p className="heading8 w-[100%]">{props.discaription}</p>
            <div className="flex justify-between items-center mt-4">
                <p className="heading9 !text-[#A89B90]">{props.name}</p>
                <img src={props.img1} alt="img" className="object-contain w-12" />
            </div>
        </div>
        </>
    );
}

export default POstpilotprops;