import { useEffect, useState } from "react";
import DashboardLayout from "../components/layout/DashboardLayout";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import Input from "../components/ui/Input";
import Select from "../components/ui/Select";
import useSettings from "../hooks/useSettings";
import useTheme from "../hooks/useTheme";

const timezoneOptions = [
  { value: "utc", label: "UTC" },
  { value: "est", label: "EST" },
  { value: "pst", label: "PST" },
  { value: "ist", label: "IST" },
];

const roleOptions = [
  { value: "admin", label: "Admin" },
  { value: "manager", label: "Manager" },
  { value: "member", label: "Member" },
];

export default function Settings() {
  const { settings, updateSetting } = useSettings();
  const { isDark, toggleTheme } = useTheme("dark");

  const [formValues, setFormValues] = useState(settings);
  const [isSaving, setIsSaving] = useState(false);
  const [saveState, setSaveState] = useState({ type: "", message: "" });

  useEffect(() => {
    setFormValues(settings);
  }, [settings]);

  useEffect(() => {
    if (!saveState.message) return;

    const timer = window.setTimeout(() => {
      setSaveState({ type: "", message: "" });
    }, 5000);

    return () => window.clearTimeout(timer);
  }, [saveState.message]);

  const onFieldChange = (key, value) => {
    setFormValues((prev) => ({ ...prev, [key]: value }));
    setSaveState({ type: "", message: "" });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaveState({ type: "", message: "" });
    setIsSaving(true);

    try {
      await new Promise((resolve) => window.setTimeout(resolve, 700));

      updateSetting("fullName", formValues.fullName);
      updateSetting("email", formValues.email);
      updateSetting("role", formValues.role);
      updateSetting("timezone", formValues.timezone);

      setSaveState({
        type: "success",
        message: "Settings saved successfully ✅",
      });
    } catch {
      setSaveState({
        type: "error",
        message: "Failed to save settings. Please try again.",
      });
    } finally {
      setIsSaving(false);
    }
  };

  const onReset = () => {
    setFormValues(settings);
    setSaveState({ type: "success", message: "Unsaved changes discarded." });
  };

  return (
    <DashboardLayout title="Settings">
      <section className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Card className="border border-[var(--panel-border,#222228)] p-6 lg:col-span-2">
          <h2 className="text-xl font-semibold text-[var(--text-primary,#FFFFFF)]">
            Profile Settings
          </h2>
          <p className="mt-2 text-sm text-[var(--text-muted,#9E9E9E)]">
            Profile preferences are automatically persisted in local storage.
          </p>

          <form className="mt-6 grid grid-cols-1 gap-4" onSubmit={handleSubmit}>
            <div>
              <label
                htmlFor="settings-full-name"
                className="mb-2 block text-sm text-[var(--text-muted,#9E9E9E)]"
              >
                Full name
              </label>
              <Input
                id="settings-full-name"
                type="text"
                placeholder="Jane Cooper"
                value={formValues.fullName}
                onChange={(event) =>
                  onFieldChange("fullName", event.target.value)
                }
              />
            </div>

            <div>
              <label
                htmlFor="settings-email"
                className="mb-2 block text-sm text-[var(--text-muted,#9E9E9E)]"
              >
                Email
              </label>
              <Input
                id="settings-email"
                type="email"
                placeholder="you@company.com"
                value={formValues.email}
                onChange={(event) => onFieldChange("email", event.target.value)}
              />
            </div>

            <div>
              <label
                htmlFor="settings-role"
                className="mb-2 block text-sm text-[var(--text-muted,#9E9E9E)]"
              >
                Role
              </label>
              <Select
                id="settings-role"
                options={roleOptions}
                value={formValues.role}
                onChange={(event) => onFieldChange("role", event.target.value)}
              />
            </div>

            <div>
              <label
                htmlFor="settings-timezone"
                className="mb-2 block text-sm text-[var(--text-muted,#9E9E9E)]"
              >
                Timezone
              </label>
              <Select
                id="settings-timezone"
                options={timezoneOptions}
                value={formValues.timezone}
                onChange={(event) =>
                  onFieldChange("timezone", event.target.value)
                }
              />
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Button
                type="submit"
                disabled={isSaving}
                className="min-w-[160px]"
              >
                {isSaving ? "Saving..." : "Save Settings"}
              </Button>

              <button
                type="button"
                onClick={onReset}
                disabled={isSaving}
                className="cursor-pointer rounded-md border border-[#D6D3E3] bg-white px-4 py-2 text-[#6F6A86] transition-colors duration-200 hover:bg-[#F5F1FF] hover:text-[#5B3FD6] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] disabled:cursor-not-allowed disabled:opacity-60"
              >
                Reset
              </button>
            </div>

            {saveState.message ? (
              <p
                role={saveState.type === "error" ? "alert" : "status"}
                aria-live="polite"
                className={
                  saveState.type === "success"
                    ? "rounded-md border border-emerald-300 bg-emerald-50 px-3 py-2 text-sm text-emerald-700"
                    : "rounded-md border border-rose-300 bg-rose-50 px-3 py-2 text-sm text-rose-700"
                }
              >
                {saveState.message}
              </p>
            ) : null}
          </form>
        </Card>

        <Card className="border border-[var(--panel-border,#222228)] p-6">
          <h2 className="text-xl font-semibold text-[var(--text-primary,#FFFFFF)]">
            Theme
          </h2>
          <p className="mt-2 text-sm text-[var(--text-muted,#9E9E9E)]">
            Switch between dark and light appearance for the dashboard.
          </p>
          <div className="mt-6">
            <Button
              type="button"
              variant={isDark ? "secondary" : "dark"}
              onClick={toggleTheme}
            >
              {isDark ? "☀️ Switch to Light" : "🌙 Switch to Dark"}
            </Button>
          </div>
        </Card>
      </section>
    </DashboardLayout>
  );
}
