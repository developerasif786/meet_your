import React from "react";
import POstpilotprops from "./POstpilotprops";
import obvi from "./img/obvi.png";
import obvi2 from "./img/obvi2.png";
import obvi3 from "./img/obvi3.png";

function PostPilot() {
  return (
    <>
      <div className=" bg-[#FDF3EA] sm:px-[75px] sm:py-24 px-4 py-10">
        <div className="w-full text-center flex justify-center items-center">
          <p className="heading3 sm:mb-[145px] mb-4 sm:w-210">
            PostPilot makes it a
            <span className="heading2 text-[63px] text-[#009387]"> cinch </span>
            to send personalized, profit-generating postcards.
          </p>
        </div>
        <div className="sm:w-[39%] w-[100%] sm:py-16">
          <span className="heading2">Powerful</span>
          <p className="heading1 sm:w-110">acquisition & retention</p>
          <p className="heading7 sm:w-112 pt-8 pb-12">
            Send one-off or triggered campaigns to customers & prospects. Target
            email leads with MailMatch™.
          </p>
          {/* 1  */}
          <POstpilotprops
            discaription="It,s like Klaviyo for direct mail. The results are absolutely insane."
            name="Ash Melwani, CMO"
            img1={obvi}
          />
        </div>
        {/* 2  */}
        <div className="flex sm:py-0 py-10">
          <div className="sm:w-[50%]"></div>
          <div className="flex flex-col items-end sm:w-[50%] w-[100%]">
            <p className="heading3 w-[100%] sm:!tracking-[-6px]">
              <span className="heading2 !text-[63px] !tracking-[-6px]">
                Fight back
              </span>
              against iOS updates, jacked-up CPCs & spam folders
            </p>
            <p className="heading7 w-[100%] pt-8 pb-12">
              Deliver your message to all of your customers — for less than the
              cost of a click.
            </p>
            {/* 1  */}

            <POstpilotprops
              discaription="PostPilot is our new weapon against sinking email engagement and rising PPC costs. The results and ROI have been outstanding. It,s now one of our core marketing channels to increase acquisition & LTV."
              name="Ash Melwani, CMO"
              img1={obvi2}
            />
          </div>
        </div>
        {/* 3  */}
        <div className="sm:w-[38%] w-[100%]">
          <p className="heading3">
            Done for
            <span className="heading2 !trxt-[63px]"> you</span>
          </p>
          <p className="heading7 sm:w-112 pt-8 pb-12">
            From design & strategy to stamp-licking, our ecom experts help you
            every step of the way.
          </p>
          {/* 1  */}
          <POstpilotprops
            discaription="The team is so knowledgeable and beyond helpful. I,m blown away by their communication, detail, and attentiveness and always feel like they have our best interest in mind. Definitely worth a try."
            name="Ash Melwani, CMO"
            img1={obvi3}
          />
        </div>
      </div>
    </>
  );
}

export default PostPilot;
