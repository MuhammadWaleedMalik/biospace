import { useState, useEffect } from 'react';
import Sidebar from './Sidebar';
import Overview from './Overview';
import UserManagement from './users/UserManagement';
import JobManagement from './jobs/JobManagement';

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    document.body.classList.add('admin-active');
    return () => {
      document.body.classList.remove('admin-active');
    };
  }, []);

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return <Overview />;
      case 'users':
        return <UserManagement />;
      case 'jobs':
        return <JobManagement />;
      default:
        return <Overview />;
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />
      <main className="flex-1 p-8">
        {renderContent()}
      </main>
    </div>
  );
}
