import Container from "../layout/Container";
import customizableIcon from "../../assets/icons/customizable.svg";
import layersIcon from "../../assets/icons/layers.svg";
import usersIcon from "../../assets/icons/users.svg";
import cursorIcon from "../../assets/icons/cursor.svg";
import toolsIcon from "../../assets/icons/tools.svg";
import monitorIcon from "../../assets/icons/monitor.svg";

const FEATURES = [
  {
    icon: customizableIcon,
    title: "Fully Customizable",
    description:
      "A good design is not only aesthetically pleasing, but also functional. It should be able to solve the problem",
  },
  {
    icon: layersIcon,
    title: "Fully Customizable",
    description:
      "A good design is not only aesthetically pleasing, but also functional. It should be able to solve the problem",
  },
  {
    icon: usersIcon,
    iconWrapperClass:
      "bg-[linear-gradient(132deg,rgba(255,152,152,1)_0%,rgba(128,84,255,1)_100%)]",
    title: "Fully Customizable",
    description:
      "A good design is not only aesthetically pleasing, but also functional. It should be able to solve the problem",
  },
  {
    icon: cursorIcon,
    title: "Fully Customizable",
    description:
      "A good design is not only aesthetically pleasing, but also functional. It should be able to solve the problem",
  },
  {
    icon: toolsIcon,
    title: "Fully Customizable",
    description:
      "A good design is not only aesthetically pleasing, but also functional. It should be able to solve the problem",
  },
  {
    icon: monitorIcon,
    title: "Fully Customizable",
    description:
      "A good design is not only aesthetically pleasing, but also functional. It should be able to solve the problem",
  },
];

function FeatureCard({ title, description, icon, iconWrapperClass }) {
  return (
    <article className="flex min-h-[371px] flex-col items-center rounded-[20px] bg-[#18181C] p-8 text-center">
      <div
        className={`mb-6 flex h-[104px] w-[104px] items-center justify-center rounded-[30px] ${
          iconWrapperClass || "bg-[#222228]"
        }`}
      >
        <img src={icon} alt="" className="h-8 w-8" aria-hidden />
      </div>

      <h3 className="text-xl font-semibold leading-[1.6] text-white">
        {title}
      </h3>

      <p className="mt-4 text-sm leading-[2] text-[#9E9E9E]">{description}</p>
    </article>
  );
}
export default function Features() {
  return (
    <section
      id="features"
      className="relative z-10 bg-black pt-0 pb-0"
      aria-labelledby="features-heading"
    >
      <Container>
        <h2
          id="features-heading"
          className="text-left text-3xl font-semibold leading-[1.67] text-white sm:text-4xl md:text-[3rem]"
        >
          Feature Boxes
        </h2>

        <p className="mt-5 max-w-[577px] text-left text-lg leading-[1.56] text-[#9E9E9E]">
          A good design is not only aesthetically pleasing, but also functional.
          It should be able to solve the problem
        </p>

        <div className="mt-12 grid grid-cols-1 gap-[30px] sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature, i) => (
            <FeatureCard
              key={i}
              title={feature.title}
              description={feature.description}
              icon={feature.icon}
              iconWrapperClass={feature.iconWrapperClass}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
