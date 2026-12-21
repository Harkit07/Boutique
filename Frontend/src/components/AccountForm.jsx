import React, { useState } from "react";
import axios from "axios";
import { useAuth } from "../context/MyContext";
import { toast } from "react-toastify";

function AccountForm() {
  const { user, setUser, token } = useAuth();
  const [updateBtn, setUpdateBtn] = useState("Save Changes");
  const [formData, setFormData] = useState({
    firstname: user?.fullname?.firstname || "",
    lastname: user?.fullname?.lastname || "",
    address: user?.address || "",
    city: user?.city || "",
    phone: user?.phone || "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setUpdateBtn("Updating...");
    try {
      const response = await axios.patch(
        `${import.meta.env.VITE_BASE_URL}/users/me`,
        {
          fullname: {
            firstname: formData.firstname,
            lastname: formData.lastname,
          },
          address: formData.address,
          city: formData.city,
          phone: formData.phone,
        },
        { headers: { Authorization: `Bearer ${token}` } },
      );
      if (response.status === 200) {
        toast.success("Profile updated!");
        setUser(response.data.user);
      }
    } catch {
      toast.error("Update failed");
    } finally {
      setUpdateBtn("Save Changes");
    }
  };

  return (
    <form className="account-edit-form" onSubmit={handleSubmit}>
      <div className="ea-grid-2">
        <div className="ea-field">
          <label htmlFor="firstname">First Name</label>
          <input
            id="firstname"
            name="firstname"
            type="text"
            value={formData.firstname}
            onChange={handleChange}
          />
        </div>
        <div className="ea-field">
          <label htmlFor="lastname">Last Name</label>
          <input
            id="lastname"
            name="lastname"
            type="text"
            value={formData.lastname}
            onChange={handleChange}
          />
        </div>
      </div>

      <div className="ea-field">
        <label htmlFor="address">Address</label>
        <input
          id="address"
          name="address"
          type="text"
          value={formData.address}
          onChange={handleChange}
        />
      </div>

      <div className="ea-grid-2">
        <div className="ea-field">
          <label htmlFor="city">City</label>
          <input
            id="city"
            name="city"
            type="text"
            value={formData.city}
            onChange={handleChange}
          />
        </div>
        <div className="ea-field">
          <label htmlFor="phone">Phone</label>
          <input
            id="phone"
            name="phone"
            type="text"
            value={formData.phone}
            onChange={handleChange}
          />
        </div>
      </div>

      <button type="submit" className="btn-navy">
        {updateBtn}
      </button>
    </form>
  );
}

export default AccountForm;
