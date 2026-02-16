import HeroBackground from "./HeroBackground";
import HeroContent from "./HeroContent";
import HeroMockup from "./HeroMockup";
import Navbar from "../../layout/Navbar";
import SubtractSvg from "../../../assets/images/Subtract.svg";

import FirstEllipse from "../../../assets/images/graphics/first-ellipse.svg";
import SecondEllipse from "../../../assets/images/graphics/second-ellipse.svg";
import ThirdEllipse from "../../../assets/images/graphics/thrid-ellipse.svg";

export default function Hero() {
  return (
    <header className="relative w-full bg-black">
      <HeroBackground />
      <img
        src={FirstEllipse}
        alt=""
        aria-hidden
        className="absolute top-[50px] left-[656px] z-0 pointer-events-none"
      />

      <img
        src={SecondEllipse}
        alt=""
        aria-hidden
        className="absolute top-[370px] left-[95px] z-0 pointer-events-none"
      />

      <img
        src={ThirdEllipse}
        alt=""
        aria-hidden
        className="absolute top-[303px] right-[121px] z-0 pointer-events-none"
      />

      <Navbar />

      <main className="relative z-10 flex flex-col items-center justify-center px-4 pt-6 sm:px-6 lg:px-8">
        <HeroContent />
        <HeroMockup />
      </main>

      <div className="relative h-[132px] w-full">
        <img
          src={SubtractSvg}
          alt=""
          aria-hidden
          className="absolute bottom-0 left-0 w-full pointer-events-none"
        />
      </div>
    </header>
  );
}
