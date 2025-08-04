import { useState } from "react";
import Head from "next/head";
import Link from "next/link";

export default function LeavePage() {
  const [formData, setFormData] = useState({
    employeeName: "",
    leaveType: "Sick Leave",
    fromDate: "",
    toDate: "",
    reason: "",
  });
  const [selectedFile, setSelectedFile] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    setSelectedFile(e.target.files[0]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Leave submitted:", formData, selectedFile);
    // You can send formData and selectedFile to backend here
  };

  // ...rest of your component remains unchanged...
  return (
    <>
      <Head>
        <title>Employee Leave | EMS</title>
      </Head>

      <div className="min-h-screen bg-gray-100 text-gray-800 flex flex-col">
        {/* Header */}
        <header className="bg-white shadow-md p-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <img src="/logo2.png" alt="Logo" className="h-10" />
            <h1 className="text-xl font-bold">BITS EMS</h1>
          </div>
          <nav className="space-x-6 font-medium hidden sm:flex">
            <Link href="/">Dashboard</Link>
            <Link href="/leave" className="text-blue-600">Leave</Link>
            
          </nav>
        </header>

        <div className="flex flex-1">
          {/* Sidebar (Left) */}
          <aside className="w-64 bg-white shadow-md p-4 hidden lg:block">
            <h2 className="text-lg font-semibold mb-4">Navigation</h2>
            <ul className="space-y-2">
              <li><Link href="/" className="hover:text-blue-600">🏠 Dashboard</Link></li>
              <li><Link href="/leave" className="hover:text-blue-600">📝 Leave Application</Link></li>
              <li><Link href="#" className="hover:text-blue-600">📅 Calendar</Link></li>
            </ul>
          </aside>

          {/* Main Content */}
          <main className="flex-1 p-6">
            <div className="bg-white rounded-xl shadow-md p-6 max-w-3xl mx-auto">
              <h2 className="text-xl font-bold mb-4">Apply for Leave</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block font-medium">Employee Name</label>
                  <input
                    type="text"
                    name="employeeName"
                    value={formData.employeeName}
                    onChange={handleChange}
                    className="w-full border px-4 py-2 rounded mt-1"
                    required
                  />
                </div>

                <div>
                  <label className="block font-medium">Leave Type</label>
                  <select
                    name="leaveType"
                    value={formData.leaveType}
                    onChange={handleChange}
                    className="w-full border px-4 py-2 rounded mt-1"
                  >
                    <option>Sick Leave</option>
                    <option>Casual Leave</option>
                    <option>Paid Leave</option>
                    <option>Maternity Leave</option>
                  </select>
                </div>

                <div className="flex gap-4">
                  <div className="flex-1">
                    <label className="block font-medium">From Date</label>
                    <input
                      type="date"
                      name="fromDate"
                      value={formData.fromDate}
                      onChange={handleChange}
                      className="w-full border px-4 py-2 rounded mt-1"
                      required
                    />
                  </div>

                  <div className="flex-1">
                    <label className="block font-medium">To Date</label>
                    <input
                      type="date"
                      name="toDate"
                      value={formData.toDate}
                      onChange={handleChange}
                      className="w-full border px-4 py-2 rounded mt-1"
                      required
                    />
                  </div>
                </div>

                {/* <div>
                  <label className="block font-medium">Reason</label>
                  <textarea
                    name="reason"
                    rows={3}
                    value={formData.reason}
                    onChange={handleChange}
                    className="w-full border px-4 py-2 rounded mt-1"
                    required
                  ></textarea>
                </div> */}
                <div>
  <label className="block font-medium">Reason</label>
  <textarea
    name="reason"
    rows={3}
    value={formData.reason}
    onChange={handleChange}
    className="w-full border px-4 py-2 rounded mt-1"
    required
  ></textarea>
</div>

<div>
  <label className="block font-medium">Upload Document (Optional)</label>
  <input
    type="file"
    name="leaveDocument"
    onChange={handleFileChange}
    className="w-full mt-1"
    accept=".pdf,.doc,.docx,.jpg,.png"
  />
</div>



                <button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-6 rounded shadow"
                >
                  Submit Leave Request
                </button>
              </form>
            </div>
          </main>

          {/* Right Sidebar */}
          <aside className="w-64 bg-white shadow-md p-4 hidden lg:block">
            <h2 className="text-lg font-semibold mb-4">Summary</h2>
            <ul className="text-sm text-gray-600 space-y-2">
              <li>• Available Leaves: 12</li>
              <li>• Pending Leaves: 1</li>
              <li>• Approved Leaves: 8</li>
            </ul>
          </aside>
        </div>

        {/* Footer */}
        <footer className="bg-white text-center p-4 text-sm text-gray-500 shadow-inner">
          © {new Date().getFullYear()} BITS EMS | All Rights Reserved
        </footer>
      </div>
    </>
  );
}
