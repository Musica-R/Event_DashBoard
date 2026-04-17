import React, { useState } from 'react';

const UserForm = ({ role, onCancel }) => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };



  const handleSubmit = async (e) => {
    e.preventDefault();

    try {

      const res = await fetch("http://127.0.0.1:8000/api/admin", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          email: formData.email,
          password: formData.password,
          role: role
        })
      });

      const data = await res.json();

      console.log("API Response:", data);
      alert("User Created Successfully");

    } catch (error) {
      console.log("Error:", error);
    }
  };

  const roleLabels = {
    admin: "Admin",
    organizer: "Organizer"
  };

  return (
    <form onSubmit={handleSubmit}>


      <div className="form-group">
        <label className="form-label">Email Address</label>
        <input
          type="email"
          name="email"
          className="form-control"
          value={formData.email}
          onChange={handleChange}
          required
          placeholder="jane@example.com"
        />
      </div>

      <div className="form-group">
        <label className="form-label">Password</label>
        <input
          type="text"
          name="password"
          className="form-control"
          value={formData.password}
          onChange={handleChange}
          required
          placeholder="Secure password"
        />
      </div>

      <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end', marginTop: '2rem' }}>
        <button type="button" className="btn btn-secondary" onClick={onCancel}>
          Cancel
        </button>
        <button type="submit" className="btn btn-primary">
          Create {roleLabels[role]}
        </button>
      </div>
    </form>
  );
};

export default UserForm;
