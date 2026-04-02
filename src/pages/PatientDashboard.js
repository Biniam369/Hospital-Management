import { useState } from "react";
import BuyMedications from "./BuyMedications";
import PatientAppointmentManager from "./PatientAppointmentManager";
import "./PatientDashboard.css"; // Ensure this is imported
import ScheduledAppointments from "./ScheduledAppointments";
import DashboardLayout from "../components/DashboardLayout";

const PatientDashboard = () => {
  const [activeTab, setActiveTab] = useState("appointments");
  const patientName = localStorage.getItem("patient_name");
  const patientId = localStorage.getItem("patient_id");

  const tabs = [
    { id: "appointments", label: "Appointment Manager" },
    { id: "scheduled", label: "Scheduled Appointments" },
    { id: "medications", label: "Buy Medications" },
  ];

  return (
    <DashboardLayout 
      tabs={tabs} 
      activeTab={activeTab} 
      onTabChange={setActiveTab}
    >
      <div className="dashboard-content">
        <h2>Welcome, {patientName || "Patient"}!</h2>
        {activeTab === "appointments" && <PatientAppointmentManager />}
        {activeTab === "scheduled" && <ScheduledAppointments />}
        {activeTab === "medications" && <BuyMedications patientId={patientId} />}
      </div>
    </DashboardLayout>
  );
};

export default PatientDashboard;
