import React from 'react';

const EventCard = ({ event, user, onEdit, onDelete }) => {
  const canModify = user.role === 'super_admin' || (user.role === 'organizer' && event.organizerId === user.id);

  return (
    <div className="glass-panel" style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column', height: '100%', transition: 'transform 0.3s' }} 
         onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
         onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
      
      <div style={{ height: '200px', width: '100%', overflow: 'hidden', position: 'relative' }}>
        <img 
          src={event.banner} 
          alt={event.title} 
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          onError={(e) => {
            e.target.onerror = null; 
            e.target.src = "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=1000&auto=format&fit=crop";
          }}
        />
        <div style={{ 
          position: 'absolute', 
          bottom: 0, 
          left: 0, 
          width: '100%', 
          padding: '2rem 1rem 1rem 1rem', 
          background: 'linear-gradient(to top, rgba(0,0,0,0.9), transparent)' 
        }}>
          <h3 style={{ margin: 0, color: 'var(--primary)', fontSize: '1.4rem' }}>{event.title}</h3>
        </div>
      </div>
      
      <div style={{ padding: '1.5rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
            📍 {event.location}
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
            ⏰ {new Date(event.time).toLocaleString([], { dateStyle: 'short', timeStyle: 'short' })}
          </span>
        </div>
        
        <p style={{ margin: 0, marginBottom: '1.5rem', lineHeight: '1.6', flex: 1, color: 'var(--text-main)' }}>
          {event.description}
        </p>

        {canModify && (
          <div style={{ display: 'flex', gap: '0.5rem', borderTop: '1px solid var(--border)', paddingTop: '1rem' }}>
            <button className="btn btn-secondary" style={{ flex: 1, padding: '0.5rem' }} onClick={() => onEdit(event)}>
              Edit
            </button>
            <button className="btn btn-danger" style={{ flex: 1, padding: '0.5rem' }} onClick={() => onDelete(event.id)}>
              Delete
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default EventCard;
