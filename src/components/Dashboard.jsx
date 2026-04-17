import React, { useState } from 'react';
import EventCard from './EventCard';
import EventForm from './EventForm';
import UserForm from './UserForm';
import Modal from './Modal';

const Dashboard = ({ user, events, users, onLogout, addEvent, editEvent, deleteEvent, addUser, deleteUser }) => {

  const [activeTab, setActiveTab] = useState(user.role === 'admin' ? 'organizers' : 'events');
  const [isEventModalOpen, setIsEventModalOpen] = useState(false);
  const [isUserModalOpen, setIsUserModalOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);

  const handleOpenEventModal = (event = null) => {
    setEditingEvent(event);
    setIsEventModalOpen(true);
  };

  const handleCloseEventModal = () => {
    setEditingEvent(null);
    setIsEventModalOpen(false);
  };

  const getFilteredUsers = (role) => users.filter(u => u.role === role);

  return (

    <div className="container" style={{ paddingTop: '2rem', paddingBottom: '4rem' }}>

      {/* Header */}

      <div className="glass-panel" style={{
        display:'flex',
        justifyContent:'space-between',
        alignItems:'center',
        padding:'1rem 2rem',
        marginBottom:'2rem'
      }}>

        <div>
          <h2 style={{margin:0,color:'var(--primary)'}}>EVENTO</h2>

          <span style={{fontSize:'0.9rem',color:'var(--text-muted)'}}>
            Welcome,
            <strong style={{color:'var(--text-main)'}}>
              {user.email}
            </strong>
            ({user.role})
          </span>
        </div>

        <div style={{display:'flex',gap:'1rem'}}>

          {user.role === 'superadmin' && (
            <button className="btn btn-secondary" onClick={()=>setIsUserModalOpen(true)}>
              + Create Admin
            </button>
          )}

          {user.role === 'admin' && (
            <button className="btn btn-secondary" onClick={()=>setIsUserModalOpen(true)}>
              + Create Organizer
            </button>
          )}

          {user.role === 'organizer' && (
            <button className="btn btn-primary" onClick={()=>handleOpenEventModal()}>
              + Create Event
            </button>
          )}

          <button className="btn btn-danger" onClick={onLogout}>
            Logout
          </button>

        </div>

      </div>

      {/* Tabs */}

      <div style={{display:'flex',gap:'1rem',marginBottom:'2rem'}}>

        {(user.role === 'superadmin' || user.role === 'admin' || user.role === 'organizer') && (
          <button
            className={`btn ${activeTab === 'events' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={()=>setActiveTab('events')}
          >
            Events
          </button>
        )}

        {user.role === 'superadmin' && (
          <button
            className={`btn ${activeTab === 'admins' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={()=>setActiveTab('admins')}
          >
            Manage Admins
          </button>
        )}

        {user.role === 'admin' && (
          <button
            className={`btn ${activeTab === 'organizers' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={()=>setActiveTab('organizers')}
          >
            Manage Organizers
          </button>
        )}

      </div>

      {/* EVENTS */}

      {activeTab === 'events' && (

        <div>

          <h2 style={{marginBottom:'1.5rem'}}>
            {user.role === 'organizer' ? 'My Events' : 'All Events'}
          </h2>

          {events.length === 0 ? (

            <div className="glass-panel" style={{padding:'3rem',textAlign:'center'}}>
              <h3>No events found</h3>
            </div>

          ) : (

            <div className="grid grid-cols-3">

              {events.map((event)=>(
                <EventCard
                  key={event.id}
                  event={event}
                  user={user}
                  onEdit={()=>handleOpenEventModal(event)}
                  onDelete={deleteEvent}
                />
              ))}

            </div>

          )}

        </div>

      )}

      {/* ADMIN / ORGANIZER TABLE */}

      {(activeTab === 'admins' || activeTab === 'organizers') && (

        <div>

          <h2 style={{marginBottom:'1.5rem'}}>
            {activeTab === 'admins' ? 'Admin List' : 'Organizer List'}
          </h2>

          {getFilteredUsers(activeTab === 'admins' ? 'admin' : 'organizer').length === 0 ? (

            <div className="glass-panel" style={{padding:'3rem',textAlign:'center'}}>
              <h3>No users found</h3>
            </div>

          ) : (

            <div className="glass-panel">

              <table style={{width:'100%'}}>

                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Password</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>

                  {getFilteredUsers(activeTab === 'admins' ? 'admin' : 'organizer').map((u)=>(
                    <tr key={u.id}>

                      <td>{u.name}</td>

                      <td>{u.email}</td>

                      <td>{u.password}</td>

                      <td>
                        <button
                          className="btn btn-danger"
                          onClick={()=>deleteUser(u.id)}
                        >
                          Delete
                        </button>
                      </td>

                    </tr>
                  ))}

                </tbody>

              </table>

            </div>

          )}

        </div>

      )}

      {/* EVENT MODAL */}

      <Modal
        isOpen={isEventModalOpen}
        onClose={handleCloseEventModal}
        title={editingEvent ? "Edit Event" : "Create Event"}
      >

        <EventForm
          event={editingEvent}
          onSubmit={(data)=>{

            if(editingEvent){
              editEvent(data)
            }else{
              addEvent(data)
            }

            handleCloseEventModal()

          }}
          onCancel={handleCloseEventModal}
        />

      </Modal>

      {/* USER MODAL */}

      <Modal
        isOpen={isUserModalOpen}
        onClose={()=>setIsUserModalOpen(false)}
        title={`Create ${user.role === 'superadmin' ? 'Admin' : 'Organizer'}`}
      >

        <UserForm
          role={user.role === 'superadmin' ? 'admin' : 'organizer'}
          onSubmit={(data)=>{
            addUser(data)
            setIsUserModalOpen(false)
          }}
          onCancel={()=>setIsUserModalOpen(false)}
        />

      </Modal>

    </div>
  );
};

export default Dashboard;