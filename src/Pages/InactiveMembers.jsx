import { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";
import { FaEdit, FaTrash } from "react-icons/fa";

const API_URL = import.meta.env.VITE_API_URL || "https://gym-project-backend-e21f.onrender.com/api";

const InactiveMembers = () => {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchInactive();
  }, []);

  const fetchInactive = async () => {
    try {
      const { data } = await axios.get(`${API_URL}/members/inactive`);
      if (data.success) setMembers(data.data);
    } catch (error) {
      toast.error("Failed to load inactive members");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this member?")) return;
    try {
      await axios.delete(`${API_URL}/members/${id}`);
      toast.success("Member deleted");
      fetchInactive();
    } catch (error) {
      toast.error("Delete failed");
    }
  };

  if (loading) return <div className="loading">Loading inactive members...</div>;

  return (
    <div className="members-page">
      <h1>Inactive Members ({members.length})</h1>
      {members.length === 0 ? (
        <div className="empty-state">
          <p>No inactive members.</p>
        </div>
      ) : (
        <div className="table-responsive">
          <table className="member-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Phone</th>
                <th>Plan</th>
                <th>Joining Date</th>
                <th>Expiry Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {members.map((member) => (
                <tr key={member._id}>
                  <td>{member.name}</td>
                  <td>{member.phone}</td>
                  <td>{member.membershipPlan}</td>
                  <td>{new Date(member.joiningDate).toLocaleDateString()}</td>
                  <td>{new Date(member.expiryDate).toLocaleDateString()}</td>
                  <td className="action-buttons">
                    <Link to={`/edit-member/${member._id}`} className="btn-icon"><FaEdit /></Link>
                    <button onClick={() => handleDelete(member._id)} className="btn-icon delete"><FaTrash /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default InactiveMembers;