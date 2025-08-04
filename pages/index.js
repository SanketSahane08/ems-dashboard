import Header from '../components/Header';
import DashboardCards from '../components/DashboardCards';
import LeaveRequests from '../components/LeaveRequests';
import NewEmployees from '../components/NewEmployees';
import TrainingStatus from '../components/TrainingStatus';
import Alerts from '../components/Alerts';
import QuickActions from '../components/QuickActions';

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-100">
      <Header />
      <main className="p-6 grid grid-cols-4 gap-4">
        <div className="col-span-3">
          <DashboardCards />
          <div className="grid grid-cols-2 gap-4 my-4">
            <LeaveRequests />
            <NewEmployees />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <TrainingStatus />
            <Alerts />
          </div>
        </div>
        <QuickActions />
      </main>
    </div>
  );
}
