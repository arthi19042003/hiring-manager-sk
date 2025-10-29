import React, { useState, useEffect } from 'react';
import axios from '../api/axios'; // Make sure this path is correct
import { useAuth } from '../context/AuthContext';
import './Profile.css';

const Profile = () => {
  const { user, updateUser } = useAuth();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    address: '', // Added address field
    city: '',
    state: '', // Added state field
    zipCode: '', // Added zipCode field
    bio: '',
    previousexperience: '', // Added previousexperience field
    skills: []
  });
  const [skillInput, setSkillInput] = useState('');
  // Separate states for experience and education if managed via separate API calls later
  // For now, included in formData for simplicity based on the PUT request structure
  // const [experience, setExperience] = useState([]);
  // const [education, setEducation] = useState([]);

  useEffect(() => {
    // Populate form data when user data is available or changes
    if (user?.profile) {
      setFormData({
        firstName: user.profile.firstName || '',
        lastName: user.profile.lastName || '',
        phone: user.profile.phone || '',
        address: user.profile.address || '',
        city: user.profile.city || '',
        state: user.profile.state || '',
        zipCode: user.profile.zipCode || '',
        bio: user.profile.bio || '',
        previousexperience: user.profile.previousexperience || '',
        skills: user.profile.skills || []
        // experience: user.profile.experience || [], // Populate if managed separately
        // education: user.profile.education || []   // Populate if managed separately
      });
      // setExperience(user.profile.experience || []); // If managing separately
      // setEducation(user.profile.education || []);   // If managing separately
    }
     // If user is null (logged out), you might want to clear the form
     else {
        setFormData({
            firstName: '', lastName: '', phone: '', address: '', city: '',
            state: '', zipCode: '', bio: '', previousexperience: '', skills: []
        });
        // setExperience([]);
        // setEducation([]);
     }
  }, [user]); // Re-run effect if user object changes

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleAddSkill = () => {
    const trimmedSkill = skillInput.trim();
    if (trimmedSkill && !formData.skills.includes(trimmedSkill)) {
      setFormData({
        ...formData,
        skills: [...formData.skills, trimmedSkill]
      });
      setSkillInput('');
    }
  };

  const handleRemoveSkill = (skillToRemove) => {
    setFormData({
      ...formData,
      skills: formData.skills.filter(skill => skill !== skillToRemove)
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ type: '', text: '' });

    try {
      // The backend route '/api/profile' expects the profile fields directly
      // Corrected URL: Removed the leading '/api'
      const response = await axios.put('/profile', formData); // Correct path relative to baseURL

      // Assuming response.data.user contains the updated user object with profile
      if (response.data.user) {
        updateUser(response.data.user); // Update context and local storage
        setMessage({ type: 'success', text: response.data.message || 'Profile updated successfully!' });
      } else {
         throw new Error("Invalid response structure from server");
      }

    } catch (error) {
      console.error("Profile update error:", error);
      setMessage({
        type: 'error',
        // Check if the error response exists and has data before accessing message
        text: error.response?.data?.message || error.message || 'Failed to update profile' // Added error.message fallback
      });
    } finally {
      setLoading(false);
    }
  };

  // Render logic...
  // Added conditional rendering for when user is null or loading
  if (!user && !loading) {
     return <div className="container"><p>Please log in to view your profile.</p></div>;
  }

  // Show loading only if user data isn't available yet and loading state is true
  if (loading && !user) {
      return <div className="container"><p>Loading profile...</p></div>;
  }


  return (
    <div className="container">
      <div className="profile-container">
        <h1>Edit Profile</h1>

        <form onSubmit={handleSubmit}>
          {/* Card for Personal Information */}
          <div className="card">
            <h2>Personal Information</h2>
            <div className="form-row">
              <div className="form-group">
                <label>First Name</label>
                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  placeholder="John"
                />
              </div>
              <div className="form-group">
                <label>Last Name</label>
                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  placeholder="Doe"
                />
              </div>
            </div>

            <div className="form-group">
              <label>Phone</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="(123) 456-7890"
              />
            </div>

            <div className="form-group">
              <label>Address</label>
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="123 Main St"
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>City</label>
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  placeholder="New York"
                />
              </div>
              <div className="form-group">
                <label>State</label>
                <input
                  type="text"
                  name="state"
                  value={formData.state}
                  onChange={handleChange}
                  placeholder="NY"
                />
              </div>
              <div className="form-group">
                <label>Zip Code</label>
                <input
                  type="text"
                  name="zipCode"
                  value={formData.zipCode}
                  onChange={handleChange}
                  placeholder="10001"
                />
              </div>
            </div>

           <div className="form-group">
              <label>Previous Experience / Current Role</label>
              <input
                type="text"
                name="previousexperience"
                value={formData.previousexperience}
                onChange={handleChange}
                placeholder="e.g., Senior Developer at XYZ Corp"
                />
          </div>


            <div className="form-group">
              <label>Bio</label>
              <textarea
                name="bio"
                value={formData.bio}
                onChange={handleChange}
                placeholder="Tell us about yourself..."
                rows="4" // Added rows for better textarea size
              />
            </div>
          </div>

          {/* Card for Skills */}
          <div className="card">
            <h2>Skills</h2>
            <div className="skills-input form-group"> {/* Added form-group for consistency */}
              <input
                type="text"
                value={skillInput}
                onChange={(e) => setSkillInput(e.target.value)}
                onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                        e.preventDefault(); // Prevent form submission on Enter key
                        handleAddSkill();
                    }
                }}
                placeholder="Add a skill and press Enter or Add"
              />
              <button type="button" onClick={handleAddSkill} className="btn btn-secondary">
                Add Skill
              </button>
            </div>
            <div className="skills-list">
              {/* Ensure formData.skills exists before mapping */}
              {formData.skills && formData.skills.length > 0 ? (
                 formData.skills.map((skill, index) => (
                    <span key={index} className="skill-tag">
                    {skill}
                    <button
                        type="button"
                        onClick={() => handleRemoveSkill(skill)}
                        className="skill-remove"
                        aria-label={`Remove ${skill}`} // Accessibility
                    >
                        ×
                    </button>
                    </span>
                 ))
              ) : (
                <p>No skills added yet.</p>
              )}
            </div>
          </div>

           {/* Add sections for Experience and Education if needed, mapping through state */}
           {/* Example for Experience (requires state management and API calls) */}
           {/*
           <div className="card">
               <h2>Work Experience</h2>
               {experience.map(exp => <div key={exp._id}>{exp.title} at {exp.company}</div>)}
               <button type="button" className="btn btn-secondary">Add Experience</button>
           </div>
           */}

          {/* Message Display */}
          {message.text && (
            <div className={`message ${message.type === 'success' ? 'success' : 'error'}`}>
              {message.text}
            </div>
          )}

          {/* Submit Button */}
          <button type="submit" className="btn btn-primary profile-save-btn" disabled={loading}>
            {loading ? 'Saving Profile...' : 'Save Profile'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Profile;