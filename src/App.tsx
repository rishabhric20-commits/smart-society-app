import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { QRScannerModal } from './components/QRScannerModal';
import { PaymentModal } from './components/PaymentModal';
import { MaintenanceBill, Visitor } from './types';

// Resident Views
import { ResidentDashboard } from './views/resident/ResidentDashboard';
import { ComplaintsView } from './views/resident/ComplaintsView';
import { PaymentsView } from './views/resident/PaymentsView';
import { VisitorsView } from './views/resident/VisitorsView';
import { NoticesView } from './views/resident/NoticesView';
import { FacilitiesView } from './views/resident/FacilitiesView';
import { ProfileView } from './views/resident/ProfileView';

// Admin Views
import { AdminDashboard } from './views/admin/AdminDashboard';
import { AdminDataVaultView } from './views/admin/AdminDataVaultView';
import { ResidentsFlatsView } from './views/admin/ResidentsFlatsView';
import { AdminComplaintsView } from './views/admin/AdminComplaintsView';
import { AdminPaymentsView } from './views/admin/AdminPaymentsView';
import { AdminExpensesView } from './views/admin/AdminExpensesView';
import { AdminNoticesView } from './views/admin/AdminNoticesView';
import { AdminReportsView } from './views/admin/AdminReportsView';

// Security Views
import { SecurityDashboard } from './views/security/SecurityDashboard';

// Staff Views
import { StaffDashboard } from './views/staff/StaffDashboard';

function MainApp() {
  const { currentUser } = useAuth();
  const [activeTab, setActiveTab] = useState('dashboard');

  // Modals state
  const [showQRScanner, setShowQRScanner] = useState(false);
  const [selectedBillForPayment, setSelectedBillForPayment] = useState<MaintenanceBill | null>(null);

  const renderRoleContent = () => {
    switch (currentUser.role) {
      case 'RESIDENT':
        switch (activeTab) {
          case 'dashboard':
            return (
              <ResidentDashboard
                setActiveTab={setActiveTab}
                onPayBill={(bill) => setSelectedBillForPayment(bill)}
                onOpenQRPass={() => setActiveTab('visitors')}
              />
            );
          case 'admin-portal':
          case 'vault':
            return <AdminDataVaultView />;
          case 'complaints':
            return <ComplaintsView />;
          case 'payments':
            return <PaymentsView onPayBill={(bill) => setSelectedBillForPayment(bill)} />;
          case 'visitors':
            return <VisitorsView />;
          case 'facilities':
            return <FacilitiesView />;
          case 'notices':
            return <NoticesView />;
          case 'profile':
            return <ProfileView />;
          default:
            return (
              <ResidentDashboard
                setActiveTab={setActiveTab}
                onPayBill={(bill) => setSelectedBillForPayment(bill)}
                onOpenQRPass={() => setActiveTab('visitors')}
              />
            );
        }

      case 'ADMIN':
        switch (activeTab) {
          case 'dashboard':
            return <AdminDashboard setActiveTab={setActiveTab} />;
          case 'admin-portal':
          case 'vault':
            return <AdminDataVaultView />;
          case 'residents':
            return <ResidentsFlatsView />;
          case 'complaints':
            return <AdminComplaintsView />;
          case 'payments':
            return <AdminPaymentsView />;
          case 'expenses':
            return <AdminExpensesView />;
          case 'notices':
            return <AdminNoticesView />;
          case 'reports':
            return <AdminReportsView />;
          default:
            return <AdminDashboard setActiveTab={setActiveTab} />;
        }

      case 'SECURITY':
        switch (activeTab) {
          case 'dashboard':
          case 'check-in':
          case 'visitors':
            return <SecurityDashboard onOpenScanner={() => setShowQRScanner(true)} />;
          default:
            return <SecurityDashboard onOpenScanner={() => setShowQRScanner(true)} />;
        }

      case 'STAFF':
        return <StaffDashboard />;

      default:
        return <div>Invalid Role</div>;
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col font-sans antialiased text-slate-900 selection:bg-emerald-500 selection:text-white">
      
      {/* Top Header */}
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />

      <div className="flex-1 max-w-7xl w-full mx-auto flex flex-col md:flex-row">
        
        {/* Left Sidebar Navigation */}
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

        {/* Main Workspace Stage */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto">
          {renderRoleContent()}
        </main>

      </div>

      {/* Global QR Scanner Modal */}
      <QRScannerModal
        isOpen={showQRScanner}
        onClose={() => setShowQRScanner(false)}
        onScanSuccess={(visitor: Visitor) => {
          setShowQRScanner(false);
        }}
      />

      {/* Global Payment Checkout Modal */}
      <PaymentModal
        bill={selectedBillForPayment}
        isOpen={!!selectedBillForPayment}
        onClose={() => setSelectedBillForPayment(null)}
        onPaymentSuccess={() => {
          // Refresh views or notify
        }}
      />

    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <MainApp />
    </AuthProvider>
  );
}
