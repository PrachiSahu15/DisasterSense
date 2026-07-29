export default function MapFilters() {
  return (

    <div className="grid grid-cols-4 gap-4 mb-6">

      <input
        placeholder="Search City..."
        className="border rounded-lg p-3"
      />

      <select className="border rounded-lg p-3">
        <option>All States</option>
      </select>

      <select className="border rounded-lg p-3">
        <option>All Disasters</option>
      </select>

      <select className="border rounded-lg p-3">
        <option>All Severity</option>
      </select>

    </div>

  );
}