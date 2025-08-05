import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { getAllInterns, addNewIntern, updateIntern, deleteIntern, generateReferralCode, generateUsername } from '../firebase/firestore';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const { currentUser, logout } = useAuth();
  const [interns, setInterns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingIntern, setEditingIntern] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    donationsRaised: 0
  });

  useEffect(() => {
    fetchInterns();
  }, []);

  const fetchInterns = async () => {
    try {
      const data = await getAllInterns();
      setInterns(data);
    } catch (error) {
      console.error('Error fetching interns:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleAddIntern = async (e) => {
    e.preventDefault();
    try {
      const username = generateUsername(formData.name);
      const referralCode = generateReferralCode(formData.name);
      
      const result = await addNewIntern({
        ...formData,
        username,
        referralCode,
        password: formData.password || 'password123'
      });
      
      if (result.success) {
        setShowAddForm(false);
        setFormData({ name: '', email: '', password: '', donationsRaised: 0 });
        fetchInterns();
        alert('Intern added successfully!');
      } else {
        alert('Failed to add intern: ' + result.message);
      }
    } catch (error) {
      console.error('Error adding intern:', error);
      alert('Error adding intern: ' + error.message);
    }
  };

  const handleUpdateIntern = async (e) => {
    e.preventDefault();
    try {
      const result = await updateIntern(editingIntern.id, formData);
      
      if (result.success) {
        setEditingIntern(null);
        setFormData({ name: '', email: '', password: '', donationsRaised: 0 });
        fetchInterns();
        alert('Intern updated successfully!');
      } else {
        alert('Failed to update intern: ' + result.message);
      }
    } catch (error) {
      alert('Error updating intern: ' + error.message);
    }
  };

  const handleDeleteIntern = async (internId) => {
    if (window.confirm('Are you sure you want to delete this intern?')) {
      try {
        const result = await deleteIntern(internId);
        if (result.success) {
          fetchInterns();
          alert('Intern deleted successfully!');
        } else {
          alert('Failed to delete intern: ' + result.message);
        }
      } catch (error) {
        alert('Error deleting intern: ' + error.message);
      }
    }
  };

  const startEdit = (intern) => {
    setEditingIntern(intern);
    setFormData({
      name: intern.name,
      email: intern.email,
      password: intern.password,
      donationsRaised: intern.donationsRaised || 0
    });
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR'
    }).format(amount);
  };

  if (!currentUser) {
    return <div>Loading...</div>;
  }

  return (
    <div className="admin-dashboard-container">
      <div className="admin-header">
        <div className="admin-info">
          <div>
            <h1>Admin Dashboard</h1>
            <p>Welcome, {currentUser.name}!</p>
          </div>
        </div>
        <button onClick={logout} className="logout-button">
          Logout
        </button>
      </div>

      <div className="admin-stats">
        <div className="stat-card">
          <h3>Total Interns</h3>
          <p>{interns.length}</p>
        </div>
                 <div className="stat-card">
           <h3>Total Raised</h3>
           <p>{formatCurrency(interns.reduce((sum, intern) => sum + (intern.donationsRaised || 0), 0))}</p>
         </div>
         <div className="stat-card">
           <h3>Average per Intern</h3>
           <p>{formatCurrency(interns.length > 0 ? interns.reduce((sum, intern) => sum + (intern.donationsRaised || 0), 0) / interns.length : 0)}</p>
         </div>
      </div>

      <div className="admin-actions">
        <button 
          onClick={() => setShowAddForm(true)} 
          className="add-intern-button"
        >
          Add New Intern
        </button>
      </div>

      {/* Add Intern Form */}
      {showAddForm && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>Add New Intern</h2>
            <form onSubmit={handleAddIntern}>
              <div className="form-group">
                <label>Name:</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Email:</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Password:</label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  placeholder="Leave empty for default password"
                />
              </div>
              <div className="form-group">
                <label>Donations Raised:</label>
                <input
                  type="number"
                  name="donationsRaised"
                  value={formData.donationsRaised}
                  onChange={handleInputChange}
                  min="0"
                />
              </div>
              <div className="modal-actions">
                <button type="submit">Add Intern</button>
                <button type="button" onClick={() => setShowAddForm(false)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Intern Form */}
      {editingIntern && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>Edit Intern</h2>
            <form onSubmit={handleUpdateIntern}>
              <div className="form-group">
                <label>Name:</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Email:</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Password:</label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                />
              </div>
              <div className="form-group">
                <label>Donations Raised:</label>
                <input
                  type="number"
                  name="donationsRaised"
                  value={formData.donationsRaised}
                  onChange={handleInputChange}
                  min="0"
                />
              </div>
              <div className="modal-actions">
                <button type="submit">Update Intern</button>
                <button type="button" onClick={() => setEditingIntern(null)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Interns Table */}
      <div className="interns-table-container">
        <h2>Manage Interns</h2>
        {loading ? (
          <div className="loading">Loading interns...</div>
        ) : (
          <div className="interns-table">
            <div className="table-header">
              <div>Name</div>
              <div>Email</div>
              <div>Referral Code</div>
              <div>Donations Raised</div>
              <div>Actions</div>
            </div>
            {interns.map((intern) => (
              <div key={intern.id} className="table-row">
                <div className="intern-info">
                  <span>{intern.name}</span>
                </div>
                <div>{intern.email}</div>
                <div><code>{intern.referralCode}</code></div>
                <div>{formatCurrency(intern.donationsRaised || 0)}</div>
                <div className="actions">
                  <button onClick={() => startEdit(intern)} className="edit-button">
                    Edit
                  </button>
                  <button onClick={() => handleDeleteIntern(intern.id)} className="delete-button">
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard; 