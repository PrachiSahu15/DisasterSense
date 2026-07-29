"use client";

import { Palette } from "lucide-react";

interface AppearanceCardProps {
  theme: string;
  setTheme: React.Dispatch<React.SetStateAction<string>>;

  language: string;
  setLanguage: React.Dispatch<React.SetStateAction<string>>;
}

const themes = ["System", "Light", "Dark"];

const languages = [
  "English",
  "Hindi",
  "Marathi",
];

export default function AppearanceCard({
  theme,
  setTheme,
  language,
  setLanguage,
}: AppearanceCardProps) {
  return (
    <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm transition hover:shadow-md">

      {/* Header */}
      <div className="mb-6 flex items-center gap-3">

        <div className="rounded-xl bg-purple-100 p-3">
          <Palette className="h-6 w-6 text-purple-600" />
        </div>

        <div>
          <h2 className="text-xl font-semibold text-gray-900">
            Appearance
          </h2>

          <p className="text-sm text-gray-500">
            Customize how DisasterSense looks and behaves.
          </p>
        </div>

      </div>

      <div className="space-y-6">

        {/* Theme */}
        <div>

          <label className="mb-3 block text-sm font-medium text-gray-700">
            Theme
          </label>

          <div className="flex flex-wrap gap-3">

            {themes.map((item) => {
              const selected = theme === item;

              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => setTheme(item)}
                  className={`rounded-full border px-5 py-2 text-sm font-medium transition ${
                    selected
                      ? "border-purple-500 bg-purple-100 text-purple-700"
                      : "border-gray-300 hover:border-purple-300"
                  }`}
                >
                  {item}
                </button>
              );
            })}

          </div>

        </div>

        {/* Language */}
        <div>

          <label className="mb-2 block text-sm font-medium text-gray-700">
            Language
          </label>

          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-200"
          >

            {languages.map((lang) => (
              <option
                key={lang}
                value={lang}
              >
                {lang}
              </option>
            ))}

          </select>

        </div>

        {/* Preview */}
        <div className="rounded-2xl border border-dashed border-purple-300 bg-purple-50 p-4">

          <h3 className="font-semibold text-purple-700">
            Preview
          </h3>

          <p className="mt-2 text-sm text-gray-600">
            Theme:
            <span className="ml-1 font-medium">
              {theme}
            </span>
          </p>

          <p className="mt-1 text-sm text-gray-600">
            Language:
            <span className="ml-1 font-medium">
              {language}
            </span>
          </p>

        </div>

      </div>

    </div>
  );
}