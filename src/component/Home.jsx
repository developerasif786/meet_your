import React from "react";
import snax from "./img/snax.png";
import star from "./img/star.png";
import Button from "./Button";
import Trusted from "./Trusted";
import WhyUse from "./WhyUse";
import PostPilot from "./PostPilot";
import Latest from "./Latest";
import Trypost from "./Trypost";
import HowObvi from "./HowObvi";
import Everything from "./Everything";
import Fast from "../Fast";
import Postslider from "./Postslider";

function Home() {
  return (
    <>
      {/* hero section  */}
      <div className=" bg-[#E0F8F2] sm:flex justify-between sm:px-19 px-4 pt-10 sm:pt-0">
        {/* left  */}
        <div className="flex flex-col justify-center tems-center">
          <p className="heading1 sm:w-[90%]">
            Meet your<span className="heading2 !text-[#009383]"> favorite</span>
            new (old)
          </p>
          <p className="heading1 sm:w-187"> marketing channel.</p>
          <p className="heading7 sm:w-135 mt-6 mb-12">
            Remarkable results. Easier than email. Postcard marketing reinvented
            for modern ecommerce.
          </p>
          <div className="sm:flex gap-10 items-center w-fit">
            <Button name="Try it Risk-free" className="px-16 py-5" />
            <div className="mt-3 sm:mt-0">
              <div className="flex gap-0.5">
                <img src={star} alt="star" className="size-6 object-contain" />
                <img src={star} alt="star" className="size-6 object-contain" />
                <img src={star} alt="star" className="size-6 object-contain" />
                <img src={star} alt="star" className="size-6 object-contain" />
                <img src={star} alt="star" className="size-6 object-contain" />
              </div>
              <p className="heading8 text-center">5.0 Shopify Rating</p>
            </div>
          </div>
        </div>
        {/* right  */}
        <div className="pt-[53px]">
          <img src={snax} alt="img" className="size-[650px] object-fill" />
        </div>
      </div>
      {/* trusted section  */}
      <Trusted />
      {/* why use section  */}
      <WhyUse />
      {/*PostPilot  section  */}
      <PostPilot />
      {/*Everything  section  */}
      <Everything />
      {/*fast lunch  section  */}
      <Fast />
      {/* post slider section  */}
      <Postslider />
      {/*How obyi  section  */}
      <HowObvi />
      {/*try post  section  */}
      <Trypost />
      {/*letest  section  */}
      <Latest />
    </>
  );
}

export default Home;
