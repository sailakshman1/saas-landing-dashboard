import Button from "../ui/Button";

const NAV_ITEMS = [
  { id: "dashboard", label: "Dashboard" },
  { id: "users", label: "Users" },
  { id: "settings", label: "Settings" },
];

export default function Sidebar() {
  return (
    <aside
      className="w-full rounded-[10px] border border-[#222228] bg-[#18181C] p-4 md:w-64"
      aria-label="Sidebar"
    >
      <nav
        className="flex flex-row gap-2 md:flex-col"
        aria-label="Dashboard navigation"
      >
        {NAV_ITEMS.map((item) => (
          <Button key={item.id} variant="secondary" className="justify-start">
            {item.label}
          </Button>
        ))}
      </nav>
    </aside>
  );
}
