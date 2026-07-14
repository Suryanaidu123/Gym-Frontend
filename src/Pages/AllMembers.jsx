import { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";
import { FaEdit, FaTrash } from "react-icons/fa";

const API_URL = import.meta.env.VITE_API_URL || "https://gym-project-backend-e21f.onrender.com/api";

const AllMembers = () => {
  const [members, setMembers] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMembers();
  }, []);

  const fetchMembers = async () => {
    try {
      const { data } = await axios.get(`${API_URL}/members`);
      if (data.success) {
        setMembers(data.data);
        setFiltered(data.data);
      }
    } catch (error) {
      toast.error("Failed to load members");
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    const term = e.target.value.toLowerCase();
    setSearch(term);
    const filteredList = members.filter(
      (m) =>
        m.name.toLowerCase().includes(term) ||
        m.phone.includes(term)
    );
    setFiltered(filteredList);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this member?")) return;
    try {
      await axios.delete(`${API_URL}/members/${id}`);
      toast.success("Member deleted");
      fetchMembers();
    } catch (error) {
      toast.error("Delete failed");
    }
  };

  const getStatus = (member) => {
    // The backend already provides active, but we can compute if needed
    return member.active ? "Active" : "Inactive";
  };

  if (loading) return <div className="loading">Loading members...</div>;

  return (
    <div className="members-page">
      <h1>All Members ({filtered.length})</h1>
      <div className="search-bar">
        <input
          type="text"
          placeholder="Search by name or phone..."
          value={search}
          onChange={handleSearch}
        />
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state">
          <p>No members found. <Link to="/add-member">Add one now</Link></p>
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
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((member) => (
                <tr key={member._id}>
                  <td>{member.name}</td>
                  <td>{member.phone}</td>
                  <td>{member.membershipPlan}</td>
                  <td>{new Date(member.joiningDate).toLocaleDateString()}</td>
                  <td>{new Date(member.expiryDate).toLocaleDateString()}</td>
                  <td>
                    <span className={`status-badge ${getStatus(member).toLowerCase()}`}>
                      {getStatus(member)}
                    </span>
                  </td>
                  <td className="action-buttons">
                    <Link to={`/edit-member/${member._id}`} className="btn-icon" title="Edit">
                      <FaEdit />
                    </Link>
                    <button
                      onClick={() => handleDelete(member._id)}
                      className="btn-icon delete"
                      title="Delete"
                    >
                      <FaTrash />
                    </button>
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

export default AllMembers;