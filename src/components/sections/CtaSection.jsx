import Container from "../layout/Container";
import Button from "../ui/Button";
import worldSpiralImage from "../../assets/images/world-spiral.svg";

export default function CtaSection() {
  return (
    <section className="relative -mt-36 sm:-mt-40 md:-mt-[185px]">
      <Container>
        <div className="relative overflow-hidden rounded-[40px] bg-[linear-gradient(175deg,rgba(255,152,152,1)_0%,rgba(128,84,255,1)_100%)] px-6 py-12 sm:px-8 md:flex md:min-h-[425px] md:items-center md:px-12 md:py-16">
          <img
            src={worldSpiralImage}
            alt=""
            aria-hidden
            className="pointer-events-none absolute -right-10 top-1/2 hidden h-[92%] max-h-[390px] -translate-y-1/2 md:block"
          />

          <div className="relative z-10 max-w-[720px] md:max-w-[60%]">
            <p className="text-xl text-white">Love our Tool?</p>

            <h2 className="mt-6 text-4xl font-semibold leading-[1.2] text-white sm:text-5xl md:text-[64px] md:leading-[1.15]">
              Feel Free to Join our
              <br />
              15 Days Free Trial
            </h2>

            <div className="mt-10">
              <Button
                variant="dark"
                href="#download"
                className="px-10 py-4 text-base"
              >
                Download Template
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
