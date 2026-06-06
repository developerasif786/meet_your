import React from "react";

function Fast() {
  return (
    <>
      <div className="bg-[#E3F8F8] sm:px-19 sm:py-26.5 px-4 py-10">
        <p className="heading3 text-center">Fast launch. Fast results.</p>
        <p className="heading2 !text-[63px] !text-[#009387] text-center">
          Here's how.
        </p>
        <div className="mt-15 flex flex-col gap-8">
          <div className="flex gap-10 items-center">
            <p className="heading2 !text-5xl">01</p>
            <p className="heading4 !text-[#2E2F3566]">Segment</p>
          </div>
          {/* 2  */}
          <div className="flex gap-10 items-center">
            <p className="heading2 !text-5xl">02</p>
            <p className="heading4 !text-[#2E2F3566]">Design</p>
          </div>
          {/* 3 */}
          <div className="flex gap-10 items-cente">
            <div className="">
              <p className="heading2 !text-5xl">03</p>
              <div className="w-0.5 h-10 bg-[#2E2F3566] ml-8"></div>
            </div>
            <div className="">
              <p className="heading4">Send</p>
              <p className="heading7 sm:w-[40%]">
                One-off announcements or automatically triggered flows.
                Customers receive their personalized cards within a week.
              </p>
            </div>
          </div>
          {/* 4 */}
          <div className="flex gap-10 items-center">
            <p className="heading2 !text-5xl">04</p>
            <p className="heading4 !text-[#2E2F3566]">Convert</p>
          </div>
        </div>
      </div>
    </>
  );
}

export default Fast;
