import { LogOut, ShieldAlert, Stethoscope, User, Users } from "lucide-react";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./ProfileHeader.css";

const ProfileHeader = () => {
  const navigate = useNavigate();
  const [userRole, setUserRole] = useState("");
  const [userName, setUserName] = useState("");

  useEffect(() => {
    // Read from localStorage
    const role = localStorage.getItem("userRole") || "Guest";
    const name = localStorage.getItem("userName") || "Unknown User";
    setUserRole(role);
    setUserName(name);
  }, []);

  const handleSignOut = () => {
    // Clear all localStorage keys to ensure full logout
    localStorage.clear();
    navigate("/");
  };

  const getRoleIcon = () => {
    switch (userRole.toLowerCase()) {
      case "admin":
        return <ShieldAlert size={20} className="role-icon admin-icon" />;
      case "doctor":
        return <Stethoscope size={20} className="role-icon doctor-icon" />;
      case "nurse":
        return <Users size={20} className="role-icon nurse-icon" />;
      case "patient":
      default:
        return <User size={20} className="role-icon patient-icon" />;
    }
  };

  return (
    <div className="profile-header">
      <div className="profile-info">
        {getRoleIcon()}
        <div className="profile-text">
          <span className="profile-name">{userName}</span>
          <span className="profile-role badge">{userRole}</span>
        </div>
      </div>
      <button className="signout-button" onClick={handleSignOut} title="Sign Out">
        <LogOut size={18} />
        <span>Sign Out</span>
      </button>
    </div>
  );
};

export default ProfileHeader;
