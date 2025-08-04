"use client";
import Link from "next/link";
import { useState } from "react";
import { Megaphone, PlusCircle } from "lucide-react";

const mockAnnouncements = [
  {
    id: 1,
    title: "🎉 Diwali Holiday",
    date: "2025-10-25",
    visibleTo: ["All"],
  },
  {
    id: 2,
    title: "📌 HR Policy Updated",
    date: "2025-08-01",
    visibleTo: ["HR", "Admin"],
  },
];

export default function AnnouncementPage() {
  const [announcements, setAnnouncements] = useState(mockAnnouncements);

  return (
    <div className="p-6 min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">
          📣 Announcements
        </h1>
        <Link
          href="/admin/announcements/new"
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          <PlusCircle size={18} />
          New Announcement
        </Link>
      </div>

      <div className="bg-white shadow rounded-xl divide-y">
        {announcements.map((item) => (
          <div
            key={item.id}
            className="p-4 hover:bg-gray-50 transition flex justify-between items-center"
          >
            <div>
              <h3 className="font-semibold text-lg text-gray-800">
                {item.title}
              </h3>
              <p className="text-sm text-gray-500">Visible to: {item.visibleTo.join(", ")}</p>
            </div>
            <span className="text-xs text-gray-400">{item.date}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
