import React from "react";

function Button(props) {
  return (
    <>
      <button
        className={`heading10 bg-amber-600 shadow-[3px_3px_0px_0px_#2E2F35] 
     py-4 px-6 rounded-[12px] border border-[#2E2F35] ${props.className} hover:bg-amber-500`}>
        {props.name}
      </button>
    </>
  );
}

export default Button;
