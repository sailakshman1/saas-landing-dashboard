import Button from "../../ui/Button";
import MainEllipse from "../../../assets/images/graphics/main-ellipse.svg";

export default function HeroContent() {
  return (
    <section className="relative mx-auto flex w-full flex-col items-center text-center">
      <img
        src={MainEllipse}
        alt=""
        aria-hidden
        className="
          pointer-events-none
          absolute
          top-[-120px]
          left-1/2
          -translate-x-1/2
          w-[650px]
          h-[650px]
          z-10
        "
      />

      <div className="relative z-20 flex w-full flex-col items-center">
        <h1
          className="
            mx-auto
            w-full
            max-w-[749px]
            text-[42px]
            leading-[48px]
            font-semibold
            tracking-tight
            text-white
            sm:text-[52px]
            sm:leading-[58px]
            lg:text-[64px]
            lg:leading-[80px]
          "
        >
          Beautiful Landing Page
          <br />
          Design for You
        </h1>

        <p
          className="
            mx-auto
            mt-6
            w-full
            max-w-[577px]
            text-[16px]
            leading-[24px]
            text-[#9E9E9E]
            sm:text-[18px]
            sm:leading-[28px]
          "
        >
          A good design is not only aesthetically pleasing, but also functional.
          It should be able to solve the problem
        </p>

        <Button
          href="#download"
          variant="primary"
          className="mt-8 rounded-[5px]"
        >
          Download Template
        </Button>
      </div>
    </section>
  );
}
