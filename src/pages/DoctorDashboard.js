import { toast } from 'react-toastify';
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";
import DoctorAppointments from "./DoctorAppointments";
import MedicalRecords from "./MedicalRecords";
import PatientRecords from "./PatientRecords";
import DashboardLayout from "../components/DashboardLayout";

const DoctorDashboard = () => {
  const [activeTab, setActiveTab] = useState("records");
  const [showForm, setShowForm] = useState(false);
  const [editRecord, setEditRecord] = useState(null);
  const [doctorName, setDoctorName] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    // Ensure doctor is logged in
    const doctorId = localStorage.getItem("doctor_id");
    const name = localStorage.getItem("doctor_name");
    if (!doctorId) {
      toast.info("Session expired. Please login again.");
      navigate("/");
    } else {
      setDoctorName(name);
    }
  }, [navigate]);

  const handleEdit = (record) => {
    setEditRecord(record);
    setShowForm(true);
  };

  const handleAddNew = () => {
    setEditRecord(null);
    setShowForm(true);
  };

  const closeForm = () => {
    setEditRecord(null);
    setShowForm(false);
  };

  const renderContent = () => {
    switch (activeTab) {
      case "records":
        return (
          <MedicalRecords
            showForm={showForm}
            onEdit={handleEdit}
            onAddNew={handleAddNew}
            closeForm={closeForm}
            editRecord={editRecord}
          />
        );
      case "patients":
        return <PatientRecords />;
      case "appointments":
        return <DoctorAppointments />;
      default:
        return null;
    }
  };

  const tabs = [
    { id: "records", label: "Medical Records" },
    { id: "patients", label: "Patient Records" },
    { id: "appointments", label: "Appointments" },
  ];

  return (
    <DashboardLayout 
      tabs={tabs} 
      activeTab={activeTab} 
      onTabChange={setActiveTab}
    >
      <div className="doctor-content">{renderContent()}</div>
    </DashboardLayout>
  );
};

export default DoctorDashboard;

