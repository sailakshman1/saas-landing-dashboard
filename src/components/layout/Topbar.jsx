export default function Topbar({ title = "Dashboard" }) {
  return (
    <header
      className="rounded-[10px] border border-[#222228] bg-[#18181C] p-4"
      aria-label="Topbar"
    >
      <h1 className="text-2xl font-semibold text-[#FFFFFF]">{title}</h1>
    </header>
  );
}
