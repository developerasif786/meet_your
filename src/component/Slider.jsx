import React from "react";
import SliderProps from "./SliderProps";
import f1 from './img/f1.png'
import f2 from './img/f2.png'
import f3 from './img/f3.png'

function Slider() {
  return (
      <div className="overflow-hidden py-16">
        <div className="slider-track">
          <SliderProps
            img={f1}
            p1="Helen Guo"
            p2="@HelenGuo_"
            p3="Been using PostPilot for years. Good for re-engagement. And you can get creative with your messaging."
          />
          <SliderProps
            img={f2}
            p1="Nathan Woods"
            p2="@HeisNathan"
            p3="We have done some rad winbacks to 360-720 days since purchase that have rocked. PostPilot team is one of my favs."
          />

          <SliderProps
            img={f3}
            p1="Helen Guo"
            p2="@HelenGuo_"
            p3="Been using PostPilot for years. Good for re-engagement. And you can get creative with your messaging."
          />
          <SliderProps
            img={f1}
            p1="Nathan Woods"
            p2="@HeisNathan"
            p3="We have done some rad winbacks to 360-720 days since purchase that have rocked. PostPilot team is one of my favs."
          />

          <SliderProps
            img={f2}
            p1="Helen Guo"
            p2="@HelenGuo_"
            p3="Been using PostPilot for years. Good for re-engagement. And you can get creative with your messaging."
          />
          <SliderProps
            img={f3}
            p1="Nathan Woods"
            p2="@HeisNathan"
            p3="We have done some rad winbacks to 360-720 days since purchase that have rocked. PostPilot team is one of my favs."
          />
          
          <SliderProps
            img={f1}
            p1="Helen Guo"
            p2="@HelenGuo_"
            p3="Been using PostPilot for years. Good for re-engagement. And you can get creative with your messaging."
          />
          <SliderProps
            img={f2}
            p1="Nathan Woods"
            p2="@HeisNathan"
            p3="We have done some rad winbacks to 360-720 days since purchase that have rocked. PostPilot team is one of my favs."
          />

          <SliderProps
            img={f3}
            p1="Helen Guo"
            p2="@HelenGuo_"
            p3="Been using PostPilot for years. Good for re-engagement. And you can get creative with your messaging."
          />
          <SliderProps
            img={f1}
            p1="Nathan Woods"
            p2="@HeisNathan"
            p3="We have done some rad winbacks to 360-720 days since purchase that have rocked. PostPilot team is one of my favs."
          />

        </div>
      </div>
  );
}

export default Slider;
