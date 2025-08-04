export default function DashboardCards() {
  const stats = [
    { count: 5, label: 'New Joiners' },
    { count: 2, label: 'Upcoming Exits' },
    { count: 3, label: 'Pending Leave Requests' },
    { count: 4, label: 'Document Expiring' },
  ];

  return (
    <div className="grid grid-cols-4 gap-4 my-4">
      {stats.map((item, i) => (
        <div key={i} className="bg-white p-6 shadow rounded text-center">
          <h2 className="text-3xl font-bold">{item.count}</h2>
          <p className="text-gray-600">{item.label}</p>
        </div>
      ))}
    </div>
  );
}
