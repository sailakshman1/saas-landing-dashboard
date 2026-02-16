import Container from "./Container";
import logo from "../../assets/logo.svg";
import twitterIcon from "../../assets/icons/social/twitter.svg";
import linkedinIcon from "../../assets/icons/social/linkedin.svg";
import discordIcon from "../../assets/icons/social/discord.svg";

const SECTION_COLUMNS = [
  ["Home", "Section One", "Section Two", "Section Tree"],
  ["Home", "Section One", "Section Two", "Section Tree"],
  ["Home", "Section One", "Section Two", "Section Tree"],
];

const SOCIAL_LINKS = [
  { label: "Twitter", href: "#", icon: twitterIcon },
  { label: "LinkedIn", href: "#", icon: linkedinIcon },
  { label: "Discord", href: "#", icon: discordIcon },
];

export default function Footer() {
  return (
    <footer className="w-full" role="contentinfo">
      <div className="bg-[#18181C] min-h-[268px] py-16 flex items-center">
        <Container>
          <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start gap-16">
            <div className="max-w-[260px]">
              <img src={logo} alt="Squid" className="w-[56px] h-[45px]" />

              <p className="mt-8 text-[16px] leading-[32px] text-[#9E9E9E]">
                A good design is not only aesthetically pleasing, but also
                functional. It should be able to solve the problem
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-x-[120px] gap-y-6">
              <div className="sm:col-span-3">
                <h3 className="text-[18px] font-semibold text-white mb-6">
                  Sections
                </h3>
              </div>

              {SECTION_COLUMNS.map((col, i) => (
                <ul key={i} className="space-y-4">
                  {col.map((item) => (
                    <li key={item}>
                      <a
                        href="#"
                        className="text-[18px] text-[#9E9E9E] hover:text-white transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                      >
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        </Container>
      </div>

      <div className="bg-black py-8">
        <Container>
          <div className="flex items-center justify-between">
            <p className="text-[#9E9E9E] text-[16px]">
              All Rights Reserved Inkyy.com 2022
            </p>

            <div className="flex items-center gap-5">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="flex h-[48px] w-[48px] items-center justify-center rounded-full bg-[#18181C] hover:bg-[#222228] transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <img src={social.icon} alt="" className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>
        </Container>
      </div>
    </footer>
  );
}
