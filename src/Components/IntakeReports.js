import React, { useState } from 'react';

const IntakeReports = ({ addReport }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    status: 'Pending',
    image: null, // 🖼️ Add image field
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData((prev) => ({ ...prev, image: file }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // You can send formData.image to backend or convert to base64 if needed
    addReport(formData);

    setFormData({
      title: '',
      description: '',
      status: 'Pending',
      image: null,
    });
  };

  return (
    <div className="glass-card">
      <form onSubmit={handleSubmit}>
        <h4 className="mb-3">Submit New Report</h4>

        <div className="mb-3">
          <label className="form-label">Report Title</label>
          <input
            type="text"
            className="form-control"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Description</label>
          <textarea
            className="form-control"
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows="3"
            required
          ></textarea>
        </div>

        <div className="mb-3">
          <label className="form-label">Upload Photo</label>
          <input
            type="file"
            className="form-control"
            accept="image/*"
            onChange={handleImageChange}
          />
        </div>

        {formData.image && (
          <div className="mb-3">
            <img
              src={URL.createObjectURL(formData.image)}
              alt="Preview"
              style={{ maxWidth: '100%', height: 'auto', borderRadius: '8px' }}
            />
          </div>
        )}

        <button type="submit" className="btn btn-primary w-100">
          Submit Report
        </button>
      </form>
    </div>
  );
};

export default IntakeReports;