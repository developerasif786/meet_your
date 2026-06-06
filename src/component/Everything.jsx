import React from "react";
import Everythingprops from "./Everythingprops";
import e1 from "./img/e1.png";
import e2 from "./img/e2.png";
import e3 from "./img/e3.png";
import e4 from "./img/e4.png";
import e5 from "./img/e5.png";
import e6 from "./img/e6.png";
function Everything() {
  return (
    <>
      <div className="bg-[#FFFFFF] w-full sm:py-24 sm:px-19 py-10 px-4">
        <p className="heading3 text-center">Everything your brand needs to</p>
        <p className="heading2 text-center sm:!text-[63px]">
          make your brand unforgettable
        </p>

        {/* card container  */}
        <div className="flex flex-wrap gap-6 justify-between mt-16">
          {/* 1  */}
          <Everythingprops
            className="bg-[#FDF3EA]"
            p1="Plug-and-play with your stack"
            p2="Native integrations provide seamless segmentation, automation & tracking. No clunky spreadsheets."
            img={e1}
          />
          {/* 2  */}
          <Everythingprops
            className="bg-[#E0F8F2]"
            p1="Run campaigns on autopilot"
            p2="Ink profits while you sleep: Just set it and forget it."
            img={e2}
          />
          {/* 3 */}
          <Everythingprops
            className="bg-[#EEECFF]"
            p1="Real-time ROI dashboard"
            p2="Track performance of every postcard by customer or discount code. Your CFO will love it."
            img={e3}
          />
          {/* 4 */}
          <Everythingprops
            className="bg-[#D9F2F7]"
            p1="Deliver WOW with *real* handwritten cards"
            p2="Our proprietary robots use real pens and ink for an unforgettable VIP touch."
            img={e4}
          />
          {/* 5 */}
          <Everythingprops
            className="bg-[#FAEDED]"
            p1="Predictable pricing"
            p2="Unlike CPCs, postage rates don,t change based on competition or who you,re targeting."
            img={e6}
          />
          {/* 6 */}
          <Everythingprops
            className="bg-[#F1F1F1]"
            p1="Complimentary concierge service"
            p2="DTC is in our DNA. Our pros will build your strategy and custom designs using battle-tested best practices."
            img={e5}
          />
        </div>
      </div>
    </>
  );
}

export default Everything;
