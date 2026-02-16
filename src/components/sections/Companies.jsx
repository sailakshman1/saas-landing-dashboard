import Container from "../layout/Container";
import smileIcon from "../../assets/icons/companies/smile.svg";
import urbanIcon from "../../assets/icons/companies/urban.svg";
import naturalIcon from "../../assets/icons/companies/natural.svg";
import waveIcon from "../../assets/icons/companies/wave.svg";
import happyIcon from "../../assets/icons/companies/happy.svg";
import alisaIcon from "../../assets/icons/companies/alisa.svg";

const LOGOS = [
  { id: 1, name: "smile", src: smileIcon },
  { id: 2, name: "urban", src: urbanIcon },
  { id: 3, name: "natural", src: naturalIcon },
  { id: 4, name: "wave", src: waveIcon },
  { id: 5, name: "happy", src: happyIcon },
  { id: 6, name: "alisa", src: alisaIcon },
];

function LogoBox({ name, src }) {
  return (
    <div className="flex h-[92px] w-[160px] items-center justify-center rounded-[10px] bg-[#000000]">
      <img
        src={src}
        alt={name}
        className="h-8 w-auto object-contain"
        loading="lazy"
      />
    </div>
  );
}

export default function Companies() {
  return (
    <section id="companies" className="relative bg-[#18181C] pt-24 pb-72">
      <div className="mx-auto w-[567px] max-w-full text-center">
        <h2 className="font-poppins text-[48px] font-semibold leading-[64px] text-white">
          Companies we Worked
          <br />
          With in Since 2015
        </h2>
      </div>

      <div className="mt-16 flex justify-center">
        <div className="flex flex-wrap justify-center gap-[30px]">
          {LOGOS.map((logo) => (
            <LogoBox key={logo.id} name={logo.name} src={logo.src} />
          ))}
        </div>
      </div>
    </section>
  );
}
