import Link from 'next/link';

export default function Header() {
  return (
    <header className="flex justify-between items-center p-4 bg-gray-200 shadow">
      <h1 className="text-xl font-bold">DASHBOARD</h1>
      <nav className="flex gap-4">
        <Link href="/employees">Employees</Link>
        <Link href="/attendance">Attendance</Link>
        <Link href="/leave">Leave</Link>
        <Link href="/payroll">Payroll</Link>
      </nav>
      <div className="flex gap-4">
        <span>🔔</span>
        <span>👤</span>
      </div>
    </header>
  );
}
