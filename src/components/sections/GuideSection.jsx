import Container from "../layout/Container";
import orbitImage from "../../assets/icons/orbit/orbit.svg";

export default function GuideSection() {
  return (
    <section
      id="guide"
      className="w-full bg-[#000000] pt-24 md:pt-32 pb-20"
      aria-labelledby="guide-heading"
    >
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="flex justify-start">
            <img
              src={orbitImage}
              alt="Orbit graphic"
              className="w-[678px] max-w-full"
            />
          </div>

          <div className="max-w-[540px] lg:pl-4">
            <h2
              id="guide-heading"
              className="
      font-poppins
      text-[48px]
      leading-[64px]
      font-semibold
      text-white
      max-w-[520px]
    "
            >
              We&apos;re here to
              <br />
              guide and help
              <br />
              you at all times
            </h2>

            <p
              className="
      mt-6
      max-w-[460px]
      text-[18px]
      leading-[28px]
      text-[#9E9E9E]
  "
            >
              A good design is not only aesthetically pleasing, but also
              functional. It should be able to solve the problem
            </p>

            <button
              type="button"
              className="
      mt-8
      rounded-lg
      bg-[linear-gradient(90deg,#FF9898_0%,#8054FF_100%)]
      px-8
      py-3
      text-base
      font-medium
      text-white
      focus-visible:outline
      focus-visible:outline-2
      focus-visible:outline-offset-2
      focus-visible:outline-white
    "
            >
              Download
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
}
