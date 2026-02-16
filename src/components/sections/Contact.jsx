import Container from "../layout/Container";
import Button from "../ui/Button";
import Input from "../ui/Input";
import globeImage from "../../assets/images/globe.svg";

import FourthEllipse from "../../assets/images/graphics/fourth-ellipse.svg";
import FifthEllipse from "../../assets/images/graphics/fifth-ellipse.svg";

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#000000] pt-40 pb-16"
      aria-labelledby="contact-heading"
    >
      <img
        src={FourthEllipse}
        alt=""
        aria-hidden
        className="pointer-events-none absolute left-[108px] top-[120px] z-[1]"
      />

      <img
        src={FifthEllipse}
        alt=""
        aria-hidden
        className="pointer-events-none absolute left-[594px] bottom-[21px] z-[1]"
      />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 items-start gap-16 lg:grid-cols-2">
          <div className="relative mx-auto w-full max-w-[500px]">
            <img
              src={globeImage}
              alt=""
              className="w-full opacity-40"
              aria-hidden
            />
          </div>

          <div className="w-full max-w-[420px]">
            <h2
              id="contact-heading"
              className="text-[48px] font-semibold leading-[60px] text-white"
            >
              Get In Touch
            </h2>

            <p className="mt-6 max-w-[420px] text-[18px] leading-[30px] text-[#9E9E9E]">
              A good design is not only aesthetically pleasing, but also
              functional. It should be able to solve the problem
            </p>

            <form
              className="mt-8 flex flex-col gap-6"
              onSubmit={(e) => e.preventDefault()}
            >
              <Input
                type="email"
                placeholder="Your Email"
                aria-label="Your Email"
              />

              <Input type="text" placeholder="Name" aria-label="Name" />

              <Input
                as="textarea"
                placeholder="Message"
                aria-label="Message"
                rows={6}
              />

              <Button
                type="submit"
                variant="primary"
                className="w-[200px] rounded-[8px]"
              >
                Get in Touch
              </Button>
            </form>
          </div>
        </div>
      </Container>
    </section>
  );
}
