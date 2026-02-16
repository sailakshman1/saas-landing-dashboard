import { useEffect, useState } from "react";
import { getAuth } from "../utils/auth";

const SETTINGS_STORAGE_KEY = "saas-settings";

const DEFAULT_SETTINGS = {
  fullName: "",
  email: "",
  role: "admin",
  timezone: "utc",
};

function getAuthDefaults() {
  const auth = getAuth();

  return {
    fullName: auth?.fullName || "",
    email: auth?.email || "",
  };
}

export default function useSettings() {
  const [settings, setSettings] = useState(() => {
    const authDefaults = getAuthDefaults();
    const rawSettings = localStorage.getItem(SETTINGS_STORAGE_KEY);

    if (!rawSettings) {
      return { ...DEFAULT_SETTINGS, ...authDefaults };
    }

    try {
      const parsedSettings = JSON.parse(rawSettings);
      return {
        ...DEFAULT_SETTINGS,
        ...parsedSettings,
        ...(authDefaults.fullName ? { fullName: authDefaults.fullName } : {}),
        ...(authDefaults.email ? { email: authDefaults.email } : {}),
      };
    } catch {
      return { ...DEFAULT_SETTINGS, ...authDefaults };
    }
  });

  useEffect(() => {
    localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settings));
  }, [settings]);

  const updateSetting = (key, value) => {
    setSettings((currentSettings) => ({ ...currentSettings, [key]: value }));
  };

  const resetSettings = () => {
    setSettings({ ...DEFAULT_SETTINGS, ...getAuthDefaults() });
  };

  return {
    settings,
    updateSetting,
    resetSettings,
  };
}
