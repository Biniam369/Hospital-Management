import { useState } from "react";
import "./AdminDashboard.css";
import AnalyticsReports from "./AnalyticsReports"; // ✅ Import the analytics page
import BillingHistory from "./BillingHistory";
import BillingInterface from "./BillingInterface";
import InventorySystem from "./InventorySystem";
import StaffManagement from "./StaffManagement";
import DashboardLayout from "../components/DashboardLayout";

const AdminDashboard = () => {
  const [activeSection, setActiveSection] = useState("inventory");

  const renderSection = () => {
    switch (activeSection) {
      case "inventory":
        return <InventorySystem />;
      case "billing":
        return <BillingInterface />;
      case "history":
        return <BillingHistory />;
      case "staff":
        return <StaffManagement />;
      case "analytics":
        return <AnalyticsReports />; // ✅ Render analytics & reports
      default:
        return null;
    }
  };

  const tabs = [
    { id: "inventory", label: "Inventory System" },
    { id: "billing", label: "Billing Interface" },
    { id: "history", label: "Billing History" },
    { id: "staff", label: "Staff Management" },
    { id: "analytics", label: "Analytics & Reports" },
  ];

  return (
    <DashboardLayout 
      tabs={tabs} 
      activeTab={activeSection} 
      onTabChange={setActiveSection}
    >
      <div className="admin-content">{renderSection()}</div>
    </DashboardLayout>
  );
};

export default AdminDashboard;
