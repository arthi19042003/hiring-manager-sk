// src/components/Profile.js
import React, { useEffect, useState } from "react";
import {
  fetchProfile,
  updateProfile,
  addExperience,
  deleteExperience,
} from "../api/profile";

const Profile = () => {
  const [profile, setProfile] = useState({});

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const data = await fetchProfile();
        setProfile(data.profile);
      } catch (err) {
        console.error("Error fetching profile:", err);
      }
    };
    loadProfile();
  }, []);

  const handleUpdate = async () => {
    try {
      const updated = await updateProfile({ firstName: "John", lastName: "Doe" });
      setProfile(updated.user.profile);
      alert("Profile updated successfully!");
    } catch (err) {
      console.error("Error updating profile:", err);
    }
  };

  const handleAddExperience = async () => {
    try {
      const updatedExp = await addExperience({ title: "Developer", company: "ABC Corp" });
      setProfile((prev) => ({ ...prev, experience: updatedExp }));
    } catch (err) {
      console.error("Error adding experience:", err);
    }
  };

  return (
    <div>
      <h2>Profile</h2>
      <p>Name: {profile.firstName} {profile.lastName}</p>
      <button onClick={handleUpdate}>Update Profile</button>

      <h3>Experience</h3>
      <ul>
        {profile.experience?.map((exp) => (
          <li key={exp._id}>{exp.title} at {exp.company}</li>
        ))}
      </ul>
      <button onClick={handleAddExperience}>Add Experience</button>
    </div>
  );
};

export default Profile;
