import { useState } from "react";
import "../App.css";
import AppointmentManager from "./AppointmentManager";
import ScheduledAppointments from "./ScheduledAppointments";
import DashboardLayout from "../components/DashboardLayout";

const NurseDashboard = () => {
  const [activeTab, setActiveTab] = useState("appointments");

  const tabs = [
    { id: "appointments", label: "Appointment Manager" },
    { id: "schedule", label: "Scheduled Appointments" },
  ];

  return (
    <DashboardLayout 
      tabs={tabs} 
      activeTab={activeTab} 
      onTabChange={setActiveTab}
    >
      <main className="content">
        {activeTab === "appointments" && <AppointmentManager />}
        {activeTab === "schedule" && <ScheduledAppointments />}
      </main>
    </DashboardLayout>
  );
};

export default NurseDashboard;
