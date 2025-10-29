import React, { useState, useEffect } from 'react';
// Corrected: Import the configured axios instance
import axios from '../api/axios';
import './ResumeUpload.css';

const ResumeUpload = () => {
  const [resumes, setResumes] = useState([]);
  const [selectedFile, setSelectedFile] = useState(null);
  const [title, setTitle] = useState('');
  const [loading, setLoading] = useState(false); // Loading state for uploads/actions
  const [listLoading, setListLoading] = useState(true); // Separate loading for the list
  const [message, setMessage] = useState({ type: '', text: '' }); // For user feedback

  // Fetch resumes when the component mounts
  useEffect(() => {
    fetchResumes();
  }, []);

  // Function to fetch the list of resumes
  const fetchResumes = async () => {
    setListLoading(true); // Start loading list
    setMessage({ type: '', text: '' }); // Clear previous messages
    try {
      // Corrected: Use plural 'resumes' path
      const response = await axios.get('/resumes'); // Fetches from http://localhost:5000/api/resumes
      setResumes(response.data);
    } catch (error) {
      console.error('Error fetching resumes:', error);
      setMessage({ type: 'error', text: 'Could not load your resumes.' }); // Inform user
      setResumes([]); // Clear resumes on error
    } finally {
      setListLoading(false); // Stop loading list
    }
  };

  // Handle file selection from the input
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setMessage({ type: '', text: '' }); // Clear message on new selection
    setSelectedFile(null); // Reset selected file first

    if (file) {
      // Validate file type
      const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
      if (!allowedTypes.includes(file.type)) {
        setMessage({ type: 'error', text: 'Invalid file type. Only PDF, DOC, and DOCX allowed.' });
        e.target.value = ''; // Clear the file input
        return;
      }
      // Validate file size (Max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        setMessage({ type: 'error', text: 'File is too large. Maximum size is 5MB.' });
        e.target.value = ''; // Clear the file input
        return;
      }
      // If valid, set the file
      setSelectedFile(file);
    }
  };

  // Handle the upload form submission
  const handleUpload = async (e) => {
    e.preventDefault();

    if (!selectedFile) {
      setMessage({ type: 'error', text: 'Please select a file to upload.' });
      return;
    }

    const formData = new FormData();
    // Key 'resume' must match upload.single('resume') in the backend resumes.js route
    formData.append('resume', selectedFile);
    // Use the entered title, or default to the original filename
    formData.append('title', title || selectedFile.name);

    setLoading(true); // Start upload loading indicator
    setMessage({ type: '', text: '' }); // Clear previous messages

    try {
      // *** CORRECTED PATH HERE: Use plural "resumes" ***
      await axios.post('/resumes/upload', formData, { // Sends to http://localhost:5000/api/resumes/upload
        headers: {
          // Axios sets this correctly for FormData, but explicit doesn't hurt
          'Content-Type': 'multipart/form-data'
        }
      });

      setMessage({ type: 'success', text: 'Resume uploaded successfully!' });
      setSelectedFile(null); // Clear selected file state
      setTitle(''); // Clear title input
      fetchResumes(); // Refresh the list after successful upload

      // Reset the file input visually
      const fileInput = document.getElementById('resume-file');
      if (fileInput) fileInput.value = '';

    } catch (error) {
      console.error('Resume upload error:', error); // Log the full error
      // Display specific backend error message if available, otherwise a generic one
      setMessage({
        type: 'error',
        text: error.response?.data?.message || error.message || 'Failed to upload resume. Please try again.'
      });
    } finally {
      setLoading(false); // Stop upload loading indicator
    }
  };

  // Handle setting a resume as active
  const handleSetActive = async (id) => {
    setMessage({ type: '', text: '' }); // Clear previous messages
    try {
       // Corrected: Use plural 'resumes' path
      await axios.put(`/resumes/active/${id}`); // Sends to http://localhost:5000/api/resumes/active/:id
      setMessage({ type: 'success', text: 'Resume set as active successfully.' });
      fetchResumes(); // Refresh list to show updated active status
    } catch (error) {
      console.error('Error setting active resume:', error);
      setMessage({
        type: 'error',
        text: error.response?.data?.message || 'Failed to set active resume.'
      });
    }
  };

  // Handle deleting a resume
  const handleDelete = async (id) => {
    // Confirmation dialog
    if (!window.confirm('Are you sure you want to delete this resume? This action cannot be undone.')) {
      return;
    }
    setMessage({ type: '', text: '' }); // Clear previous messages
    try {
       // Corrected: Use plural 'resumes' path
      await axios.delete(`/resumes/${id}`); // Sends to http://localhost:5000/api/resumes/:id
      setMessage({ type: 'success', text: 'Resume deleted successfully.' });
      fetchResumes(); // Refresh list after deletion
    } catch (error) {
      console.error('Error deleting resume:', error);
      setMessage({
        type: 'error',
        text: error.response?.data?.message || 'Failed to delete resume.'
      });
    }
  };

  // --- Helper Functions ---
  const formatFileSize = (bytes) => {
    if (bytes == null || bytes === 0) return '0 Bytes'; // Handle null/zero bytes
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB'];
    // Ensure bytes is a number before using Math.log
    const bytesNum = Number(bytes);
    if (isNaN(bytesNum) || bytesNum < 0) return 'Invalid size';
    // Prevent log(0) error
    if (bytesNum === 0) return '0 Bytes';
    const i = Math.floor(Math.log(bytesNum) / Math.log(k));
    // Use parseFloat to handle potential floating point numbers from calculation
    return parseFloat((bytesNum / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const formatDate = (dateString) => {
     if (!dateString) return 'N/A';
     try {
       // Consistent date formatting
       return new Date(dateString).toLocaleDateString('en-US', { // en-US for Month Day, Year
         year: 'numeric',
         month: 'long',
         day: 'numeric'
       });
     } catch (e) {
        console.error("Invalid date:", dateString, e);
        return 'Invalid Date';
     }
  };

  // --- Render Logic ---
  return (
    <div className="container">
      <div className="resume-container">
        <h1>Resume Management</h1>

        {/* Upload Form Card */}
        <div className="card">
          <h2>Upload New Resume</h2>
          <form onSubmit={handleUpload}>
            <div className="form-group">
              <label htmlFor="resume-title">Title (Optional)</label>
              <input
                id="resume-title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Software Engineer Resume V2"
              />
            </div>
            <div className="form-group">
              <label htmlFor="resume-file">Resume File (PDF, DOC, DOCX - Max 5MB)</label>
              <input
                id="resume-file"
                type="file"
                accept=".pdf,.doc,.docx,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document" // More specific accept types
                onChange={handleFileChange}
                required // Make file selection required
              />
            </div>
            {selectedFile && (
              <p className="file-info">
                Selected: {selectedFile.name} ({formatFileSize(selectedFile.size)})
              </p>
            )}
            {/* Display messages (success or error) */}
            {message.text && (
              <div className={`message ${message.type === 'success' ? 'success' : 'error'}`}>
                {message.text}
              </div>
            )}
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Uploading...' : 'Upload Resume'}
            </button>
          </form>
        </div>

        {/* Resume List Card */}
        <div className="card">
          <h2>Your Resumes</h2>
          {listLoading ? (
             <p className="loading">Loading resumes...</p>
          ) : resumes.length === 0 ? (
            <p className="no-resumes">No resumes uploaded yet.</p>
          ) : (
            <div className="resumes-list">
              {resumes.map((resume) => (
                <div key={resume._id} className={`resume-item ${resume.isActive ? 'active' : ''}`}>
                  <div className="resume-info">
                    {/* Display title or filename if title is missing */}
                    <h3>{resume.title || resume.fileName}</h3>
                    <p className="resume-meta">
                      {resume.fileName} • {formatFileSize(resume.fileSize)}
                    </p>
                    <p className="resume-date">Uploaded: {formatDate(resume.uploadedAt)}</p>
                    {resume.isActive && <span className="active-badge">Active</span>}
                  </div>
                  <div className="resume-actions">
                    {/* Only show "Set Active" if it's not already active */}
                    {!resume.isActive && (
                      <button
                        onClick={() => handleSetActive(resume._id)}
                        className="btn btn-secondary" // Use a secondary style
                      >
                        Set Active
                      </button>
                    )}
                    {/* Add download button if needed */}
                    {/*
                    <a href={`http://localhost:5000${resume.filePath}`} // Construct download URL
                       target="_blank"
                       rel="noopener noreferrer"
                       className="btn btn-info">
                       Download
                    </a>
                    */}
                    <button
                      onClick={() => handleDelete(resume._id)}
                      className="btn btn-danger" // Use danger style
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ResumeUpload;

