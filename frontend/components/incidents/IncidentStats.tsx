interface Props {
  total: number;
  active: number;
  high: number;
  critical: number;
}

export default function IncidentStats({
  total,
  active,
  high,
  critical,
}: Props) {
  const cards = [
    {
      title: "Total Incidents",
      value: total,
      color: "bg-blue-500",
    },
    {
      title: "Active",
      value: active,
      color: "bg-green-500",
    },
    {
      title: "High",
      value: high,
      color: "bg-orange-500",
    },
    {
      title: "Critical",
      value: critical,
      color: "bg-red-500",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">
      {cards.map((card) => (
        <div
          key={card.title}
          className="rounded-xl bg-white shadow-lg p-6"
        >
          <div className="text-gray-500">
            {card.title}
          </div>

          <div
            className={`mt-3 text-3xl font-bold text-white rounded-lg p-3 ${card.color}`}
          >
            {card.value}
          </div>
        </div>
      ))}
    </div>
  );
}