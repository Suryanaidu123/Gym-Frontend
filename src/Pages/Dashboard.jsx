import { useEffect, useState } from "react";
import axios from "axios";
import { FaUsers, FaUserCheck, FaUserTimes, FaClock, FaDumbbell } from "react-icons/fa";
import { Link } from "react-router-dom";

const API_URL = import.meta.env.VITE_API_URL || "https://gym-project-backend-e21f.onrender.com/api";

const Dashboard = () => {
  const [stats, setStats] = useState({
    total: 0,
    active: 0,
    inactive: 0,
    expiringSoon: 0,
  });
  const [recentMembers, setRecentMembers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const { data: all } = await axios.get(`${API_URL}/members`);
      const { data: active } = await axios.get(`${API_URL}/members/active`);
      const { data: inactive } = await axios.get(`${API_URL}/members/inactive`);

      // Expiring soon (next 30 days)
      const now = new Date();
      const thirtyDaysLater = new Date();
      thirtyDaysLater.setDate(now.getDate() + 30);
      const expiringSoon = all.data.filter((m) => {
        const exp = new Date(m.expiryDate);
        return exp > now && exp <= thirtyDaysLater;
      }).length;

      setStats({
        total: all.count,
        active: active.count,
        inactive: inactive.count,
        expiringSoon,
      });

      // Get 5 most recent members
      setRecentMembers(all.data.slice(0, 5));
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="loading">Loading dashboard...</div>;

  return (
    <div className="dashboard">
      {/* Welcome Banner */}
      <div className="welcome-banner">
        <h1><FaDumbbell /> Gym Member Dashboard</h1>
        <p>Welcome back! Here's your membership overview for today.</p>
      </div>

      {/* Stats Cards */}
      <div className="stats-grid">
        <div className="stat-card blue">
          <div className="stat-icon"><FaUsers /></div>
          <div className="stat-info">
            <h3>{stats.total}</h3>
            <p>Total Members</p>
          </div>
        </div>
        <div className="stat-card green">
          <div className="stat-icon"><FaUserCheck /></div>
          <div className="stat-info">
            <h3>{stats.active}</h3>
            <p>Active Members</p>
          </div>
        </div>
        <div className="stat-card red">
          <div className="stat-icon"><FaUserTimes /></div>
          <div className="stat-info">
            <h3>{stats.inactive}</h3>
            <p>Inactive Members</p>
          </div>
        </div>
        <div className="stat-card orange">
          <div className="stat-icon"><FaClock /></div>
          <div className="stat-info">
            <h3>{stats.expiringSoon}</h3>
            <p>Expiring Soon (30 days)</p>
          </div>
        </div>
      </div>

      {/* Quick Links */}
      <div className="quick-links">
        <Link to="/members" className="btn btn-primary">Manage Members</Link>
        <Link to="/add-member" className="btn btn-secondary">Add New Member</Link>
      </div>

      {/* Recent Members Table (optional, makes dashboard feel alive) */}
      {recentMembers.length > 0 && (
        <div style={{ marginTop: "2rem" }}>
          <h2 style={{ color: "#1e3a8a", marginBottom: "1rem" }}>Recent Members</h2>
          <div className="table-responsive">
            <table className="member-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Plan</th>
                  <th>Expiry</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {recentMembers.map((member) => (
                  <tr key={member._id}>
                    <td>{member.name}</td>
                    <td>{member.membershipPlan}</td>
                    <td>{new Date(member.expiryDate).toLocaleDateString()}</td>
                    <td>
                      <span className={`status-badge ${member.active ? "active" : "inactive"}`}>
                        {member.active ? "Active" : "Inactive"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;