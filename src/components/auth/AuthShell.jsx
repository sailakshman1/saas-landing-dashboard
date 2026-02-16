import { Link } from "react-router-dom";
import Card from "../ui/Card";

export default function AuthShell({
  title,
  description,
  children,
  footerText,
  footerLinkLabel,
  footerLinkTo,
}) {
  return (
    <div className="min-h-screen bg-[#000000] font-sans text-[#FFFFFF] antialiased">
      <main className="flex min-h-screen items-center justify-center px-4 py-10 sm:px-6">
        <Card
          as="section"
          aria-label={title}
          className="w-full max-w-md border border-[#222228] bg-[#18181C] p-6 shadow-lg sm:p-8"
        >
          <div className="space-y-2">
            <h1 className="text-3xl font-semibold tracking-tight text-[#FFFFFF]">
              {title}
            </h1>
            <p className="text-sm text-[#9E9E9E]">{description}</p>
          </div>

          <div className="mt-6">{children}</div>

          <p className="mt-6 text-sm text-[#9E9E9E]">
            {footerText}{" "}
            <Link
              to={footerLinkTo}
              className="font-medium text-[#FFFFFF] no-underline transition-colors transition-opacity duration-200 hover:text-[#D7AEFB] hover:opacity-80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {footerLinkLabel}
            </Link>
          </p>

          <p className="mt-4 text-sm text-[#9E9E9E]">
            <Link
              to="/"
              className="text-[#FFFFFF] no-underline transition-colors transition-opacity duration-200 hover:text-[#D7AEFB] hover:opacity-80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Back to home
            </Link>
          </p>
        </Card>
      </main>
    </div>
  );
}
