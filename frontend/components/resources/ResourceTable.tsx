"use client";

import { Resource } from "@/types/resource";

interface Props {
  resources: Resource[];
}

export default function ResourceTable({ resources }: Props) {
  return (
    <div className="overflow-hidden rounded-2xl bg-white shadow">
      <table className="w-full">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-4 text-left">Name</th>
            <th className="p-4 text-left">Type</th>
            <th className="p-4 text-left">Address</th>
            <th className="p-4 text-left">Phone</th>
            <th className="p-4 text-left">Source</th>
          </tr>
        </thead>

        <tbody>
          {resources.map((resource, index) => (
            <tr
              key={index}
              className="border-t hover:bg-gray-50"
            >
              <td className="p-4">{resource.name}</td>
              <td className="p-4 capitalize">{resource.type}</td>
              <td className="p-4">{resource.address || "-"}</td>
              <td className="p-4">{resource.phone || "-"}</td>
              <td className="p-4">{resource.source}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}