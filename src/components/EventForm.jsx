import React, { useState } from 'react';

const EventForm = ({ event, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    title: event ? event.title : '',
    description: event ? event.description : '',
    location: event ? event.location : '',
    time: event ? event.time : '',
    banner: event ? event.banner : '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (event) {
      onSubmit({ ...event, ...formData });
    } else {
      onSubmit(formData);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-group">
        <label className="form-label">Banner Image URL</label>
        <input 
          type="url" 
          name="banner" 
          className="form-control" 
          value={formData.banner} 
          onChange={handleChange} 
          required 
          placeholder="https://example.com/image.jpg"
        />
      </div>

      <div className="form-group">
        <label className="form-label">Event Title</label>
        <input 
          type="text" 
          name="title" 
          className="form-control" 
          value={formData.title} 
          onChange={handleChange} 
          required 
          placeholder="Neon Nights 2026"
        />
      </div>

      <div className="form-group">
        <label className="form-label">Description</label>
        <textarea 
          name="description" 
          className="form-control" 
          value={formData.description} 
          onChange={handleChange} 
          required 
          rows="3"
          placeholder="Describe your event..."
        />
      </div>

      <div className="grid grid-cols-2" style={{ gap: '1rem', marginBottom: '1.5rem' }}>
        <div>
          <label className="form-label">Location</label>
          <input 
            type="text" 
            name="location" 
            className="form-control" 
            value={formData.location} 
            onChange={handleChange} 
            required 
            placeholder="Cyber City"
          />
        </div>
        <div>
          <label className="form-label">Time</label>
          <input 
            type="datetime-local" 
            name="time" 
            className="form-control" 
            value={formData.time} 
            onChange={handleChange} 
            required 
          />
        </div>
      </div>

      <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end', marginTop: '2rem' }}>
        <button type="button" className="btn btn-secondary" onClick={onCancel}>
          Cancel
        </button>
        <button type="submit" className="btn btn-primary">
          {event ? 'Update Event' : 'Create Event'}
        </button>
      </div>
    </form>
  );
};

export default EventForm;
