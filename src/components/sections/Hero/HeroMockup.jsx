import PieChart from "../../../assets/icons/hero/PieChart.svg";
import UsersTop from "../../../assets/icons/hero/users-top.svg";
import Graph from "../../../assets/icons/hero/graph.svg";

import Left1 from "../../../assets/icons/hero/leftbox/left-1.svg";
import Left2 from "../../../assets/icons/hero/leftbox/left-2..svg";
import Left3 from "../../../assets/icons/hero/leftbox/left-3.svg";
import Left4 from "../../../assets/icons/hero/leftbox/left-4.svg";

import Right1 from "../../../assets/icons/hero/rightbox/right-1.svg";
import Right2 from "../../../assets/icons/hero/rightbox/right-2.svg";
import Right3 from "../../../assets/icons/hero/rightbox/right-3.svg";
import Right4 from "../../../assets/icons/hero/rightbox/right-4.svg";
import Right5 from "../../../assets/icons/hero/rightbox/right-5.svg";

export default function HeroMockup() {
  return (
    <section
      className="relative z-10 mx-auto mt-10 w-fit
      rounded-[20px] border border-[#1a1a1f]
      bg-[#0f0f12]
      px-[50px] py-[53px]
      shadow-2xl"
      aria-label="Dashboard preview"
    >
      <div
        className="grid grid-cols-1 gap-5
        lg:grid-cols-[230px_230px_230px]
        lg:gap-x-5
        justify-center"
      >
        <aside className="relative rounded-2xl bg-[#1a1a1f] h-[444px]">
          <img
            src={Left1}
            alt=""
            className="absolute top-[25px] left-[102px] right-[103px]"
          />

          <img
            src={Left2}
            alt=""
            className="absolute top-[78px] left-[29px] right-[33px]"
          />

          <img
            src={Left3}
            alt=""
            className="absolute top-[111px] left-[29px] right-[71px]"
          />

          <img
            src={Left3}
            alt=""
            className="absolute top-[158px] left-[29px] right-[71px]"
          />

          <img
            src={Left3}
            alt=""
            className="absolute top-[205px] left-[29px] right-[71px]"
          />

          <img
            src={Left3}
            alt=""
            className="absolute top-[252px] left-[29px] right-[71px]"
          />

          <img
            src={Left4}
            alt=""
            className="absolute top-[351px] left-[69px] right-[71px]"
          />
        </aside>

        <div className="flex flex-col gap-[10px]">
          <div className="flex items-center justify-center rounded-2xl bg-[#1a1a1f] p-4 h-[217px]">
            <img
              src={PieChart}
              alt="Revenue distribution pie chart"
              className="w-[192px] h-[155px] object-contain"
            />
          </div>

          <div className="relative rounded-2xl bg-[#1a1a1f] h-[217px]">
            <img
              src={UsersTop}
              alt="User summary"
              className="absolute top-[25px] left-[24px] right-[15px]"
            />

            <div className="absolute top-[70px] left-[24px] right-[15px] h-[1px] bg-[#313139]" />

            <img
              src={Graph}
              alt="User activity graph"
              className="absolute top-[93px] left-[30px] right-[30px] bottom-[30px] object-contain"
            />
          </div>
        </div>

        <div className="flex flex-col gap-[10px]">
          <aside className="rounded-2xl bg-[#1a1a1f] h-[331px]">
            <div
              className="flex h-full flex-col justify-between
              pt-[25px] pb-[28px]
              pl-[18px] pr-[20px]"
            >
              <img src={Right1} alt="" className="w-full object-contain" />
              <img src={Right2} alt="" className="w-full object-contain" />
              <img src={Right3} alt="" className="w-full object-contain" />
              <img src={Right4} alt="" className="w-full object-contain" />
              <img src={Right5} alt="" className="w-full object-contain" />
            </div>
          </aside>

          <div className="rounded-2xl bg-[#1a1a1f] h-[103px]" />
        </div>
      </div>
    </section>
  );
}
