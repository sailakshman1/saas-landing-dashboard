import Container from "./Container";
import Button from "../ui/Button";
import squidLogo from "../../assets/squid.svg";

export default function Navbar() {
  return (
    <nav className="relative w-full" aria-label="Main navigation">
      <div className="relative hidden h-[100px] w-full lg:block">
        <img
          src={squidLogo}
          alt="Squid"
          className="
            absolute
            left-[165px]
            top-[32px]
            w-[132px]
            h-auto
            object-contain
          "
        />

        <a
          href="/"
          className="
            absolute
            right-[397px]
            top-[35px]
            text-[16px]
            text-[#9E9E9E]
            transition-colors
            hover:text-white
            focus-visible:outline
            focus-visible:outline-2
            focus-visible:outline-offset-2
            focus-visible:outline-white
          "
        >
          Home
        </a>

        <div className="absolute right-[165px] top-[27px]">
          <Button href="#download" variant="primary" className="rounded-[5px]">
            Download Template
          </Button>
        </div>
      </div>

      <Container className="flex items-center justify-between py-5 lg:hidden">
        <a href="/" className="flex items-center">
          <img
            src={squidLogo}
            alt="Squid"
            className="w-[110px] h-auto object-contain"
          />
        </a>

        <div className="flex items-center gap-4">
          <a
            href="/"
            className="text-[#9E9E9E] hover:text-white transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Home
          </a>

          <Button href="#download" variant="primary" className="rounded-[5px]">
            Download
          </Button>
        </div>
      </Container>
    </nav>
  );
}
