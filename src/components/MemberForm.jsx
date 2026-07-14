import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

const API_URL = import.meta.env.VITE_API_URL || "https://gym-project-backend-e21f.onrender.com/api";

const initialForm = {
  name: "",
  phone: "",
  email: "",
  gender: "Male",
  age: "",
  membershipPlan: "",
  joiningDate: "",
  expiryDate: "",
  address: "",
};

const MemberForm = () => {
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { id } = useParams(); // if editing
  const isEditing = Boolean(id);

  useEffect(() => {
    if (isEditing) {
      fetchMember();
    }
  }, [id]);

  const fetchMember = async () => {
    try {
      setLoading(true);
      const { data } = await axios.get(`${API_URL}/members/${id}`);
      if (data.success) {
        const member = data.data;
        setForm({
          name: member.name,
          phone: member.phone,
          email: member.email,
          gender: member.gender,
          age: member.age,
          membershipPlan: member.membershipPlan,
          joiningDate: member.joiningDate?.slice(0, 10),
          expiryDate: member.expiryDate?.slice(0, 10),
          address: member.address,
        });
      }
    } catch (error) {
      toast.error("Failed to fetch member details");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      if (isEditing) {
        await axios.put(`${API_URL}/members/${id}`, form);
        toast.success("Member updated successfully");
      } else {
        await axios.post(`${API_URL}/members`, form);
        toast.success("Member added successfully");
      }
      navigate("/members");
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  if (loading && isEditing) return <div className="loading">Loading...</div>;

  return (
    <div className="form-container">
      <h2>{isEditing ? "Edit Member" : "Add New Member"}</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-grid">
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={form.name}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="phone"
            placeholder="Phone"
            value={form.phone}
            onChange={handleChange}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            required
          />
          <select name="gender" value={form.gender} onChange={handleChange}>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
          <input
            type="number"
            name="age"
            placeholder="Age"
            value={form.age}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="membershipPlan"
            placeholder="Membership Plan (e.g., Monthly, Yearly)"
            value={form.membershipPlan}
            onChange={handleChange}
            required
          />
          <label>Joining Date</label>
          <input
            type="date"
            name="joiningDate"
            value={form.joiningDate}
            onChange={handleChange}
            required
          />
          <label>Expiry Date</label>
          <input
            type="date"
            name="expiryDate"
            value={form.expiryDate}
            onChange={handleChange}
            required
          />
        </div>
        <textarea
          name="address"
          placeholder="Address"
          value={form.address}
          onChange={handleChange}
          required
          rows="3"
        />
        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? "Saving..." : isEditing ? "Update Member" : "Add Member"}
        </button>
      </form>
    </div>
  );
};

export default MemberForm;