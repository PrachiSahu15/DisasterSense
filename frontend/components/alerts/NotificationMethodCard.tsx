"use client";

import { Bell, Mail, MessageSquare } from "lucide-react";

interface NotificationMethodCardProps {
  methods: {
    push: boolean;
    email: boolean;
    sms: boolean;
  };
  setMethods: React.Dispatch<
    React.SetStateAction<{
      push: boolean;
      email: boolean;
      sms: boolean;
    }>
  >;
}

export default function NotificationMethodCard({
  methods,
  setMethods,
}: NotificationMethodCardProps) {
  function toggleMethod(key: keyof typeof methods) {
    setMethods((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  }

  const notificationMethods = [
    {
      key: "push" as const,
      title: "Push Notifications",
      description: "Receive instant alerts on your device.",
      icon: Bell,
      color: "text-red-600",
      bg: "bg-red-50",
    },
    {
      key: "email" as const,
      title: "Email",
      description: "Get alerts directly in your inbox.",
      icon: Mail,
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
    {
      key: "sms" as const,
      title: "SMS",
      description: "Receive emergency text messages.",
      icon: MessageSquare,
      color: "text-green-600",
      bg: "bg-green-50",
    },
  ];

  return (
    <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm transition hover:shadow-md">

      <div className="mb-6">
        <h2 className="text-xl font-semibold text-gray-900">
          Notification Methods
        </h2>

        <p className="mt-1 text-sm text-gray-500">
          Choose how you would like to receive alerts.
        </p>
      </div>

      <div className="space-y-4">
        {notificationMethods.map((item) => {
          const Icon = item.icon;
          const enabled = methods[item.key];

          return (
            <div
              key={item.key}
              className={`flex items-center justify-between rounded-2xl border p-5 transition ${
                enabled
                  ? "border-red-300 bg-red-50"
                  : "border-gray-200 hover:border-red-300"
              }`}
            >
              <div className="flex items-center gap-4">

                <div className={`rounded-xl p-3 ${item.bg}`}>
                  <Icon className={`h-6 w-6 ${item.color}`} />
                </div>

                <div>
                  <h3 className="font-semibold text-gray-900">
                    {item.title}
                  </h3>

                  <p className="text-sm text-gray-500">
                    {item.description}
                  </p>
                </div>

              </div>

              <button
                type="button"
                onClick={() => toggleMethod(item.key)}
                className={`relative h-7 w-14 rounded-full transition ${
                  enabled ? "bg-red-600" : "bg-gray-300"
                }`}
              >
                <span
                  className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition ${
                    enabled ? "left-8" : "left-1"
                  }`}
                />
              </button>

            </div>
          );
        })}
      </div>
    </div>
  );
}