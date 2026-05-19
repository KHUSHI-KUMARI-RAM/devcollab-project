import React, { useState } from 'react';
import { LayoutDashboard, BarChart2, Plus, Moon, Sun, Calendar } from 'lucide-react';

export default function App() {
  const [darkMode, setDarkMode] = useState(false);

  // 1. DUMMY TASKS DATA
  const [tasks, setTasks] = useState([
    { id: '1', title: 'Login Page UI Design', desc: 'Create a responsive login form with validation.', status: 'todo', priority: 'High', date: 'May 20' },
    { id: '2', title: 'Database Connectivity', desc: 'Setup MongoDB connection and create User schema.', status: 'todo', priority: 'Medium', date: 'May 22' },
    { id: '3', title: 'Sidebar & Navbar Customization', desc: 'Implement sidebar routing and theme toggle button.', status: 'in-progress', priority: 'Low', date: 'May 19' },
    { id: '4', title: 'Project Setup with Vite', desc: 'Initialize React application and install lucide icons.', status: 'done', priority: 'High', date: 'May 18' }
  ]);

  // Styling Objects (Frosted Pink Color Added)
  const containerStyle = {
    display: 'flex',
    height: '100vh',
    width: '100vw',
    overflow: 'hidden',
    fontFamily: 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif',
    backgroundColor: darkMode ? '#0f172a' : '#fff0f5', // Premium Frosted Pink Look
    color: darkMode ? '#f8fafc' : '#1e293b',
    transition: 'all 0.3s ease'
  };

  const cardStyle = (priority) => ({
    backgroundColor: darkMode ? '#334155' : '#ffffff',
    borderRadius: '10px',
    padding: '14px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
    borderLeft: priority === 'High' ? '4px solid #ef4444' : priority === 'Medium' ? '4px solid #f59e0b' : '4px solid #10b981',
    display: 'flex',
    flexDirection: 'column',
    gap: '8px'
  });

  const badgeStyle = (priority) => ({
    fontSize: '11px',
    fontWeight: 'bold',
    padding: '3px 8px',
    borderRadius: '4px',
    width: 'fit-content',
    backgroundColor: priority === 'High' ? '#ffeeef' : priority === 'Medium' ? '#fffbeb' : '#ecfdf5',
    color: priority === 'High' ? '#ef4444' : priority === 'Medium' ? '#d97706' : '#10b981'
  });

  return (
    <div style={containerStyle}>
      
      {/* SIDEBAR */}
      <aside style={{ width: '260px', borderRight: darkMode ? '1px solid #1e293b' : '1px solid #e2e8f0', backgroundColor: darkMode ? '#1e293b' : '#ffffff', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '20px' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '35px', paddingLeft: '8px' }}>
            <div style={{ backgroundColor: '#4f46e5', color: 'white', padding: '8px 12px', borderRadius: '8px', fontWeight: 'bold', fontSize: '20px' }}>DC</div>
            <span style={{ fontWeight: 'bold', fontSize: '20px' }}>DevCollab</span>
          </div>
          <nav style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <button style={{ display: 'flex', alignItems: 'center', gap: '12px', width: '100%', padding: '12px', border: 'none', borderRadius: '10px', backgroundColor: '#e0e7ff', color: '#4f46e5', fontWeight: '600', cursor: 'pointer' }}>
              <LayoutDashboard size={20} />
              <span>Kanban Board</span>
            </button>
            <button style={{ display: 'flex', alignItems: 'center', gap: '12px', width: '100%', padding: '12px', border: 'none', borderRadius: '10px', backgroundColor: 'transparent', color: '#64748b', fontWeight: '600', cursor: 'pointer' }}>
              <BarChart2 size={20} />
              <span>Analytics</span>
            </button>
          </nav>
        </div>
        <div style={{ fontSize: '12px', color: '#94a3b8', paddingLeft: '8px' }}>© 2026 DevCollab Workspace</div>
      </aside>

      {/* MAIN CONTENT AREA */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        
        {/* NAVBAR */}
        <header style={{ height: '64px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 24px', borderBottom: darkMode ? '1px solid #1e293b' : '1px solid #e2e8f0', backgroundColor: darkMode ? '#1e293b' : '#ffffff' }}>
          <h1 style={{ fontSize: '20px', fontWeight: 'bold', margin: 0 }}>Project Board</h1>
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
            <button onClick={() => setDarkMode(!darkMode)} style={{ padding: '8px', borderRadius: '8px', border: darkMode ? '1px solid #334155' : '1px solid #cbd5e1', backgroundColor: 'transparent', cursor: 'pointer', display: 'flex', alignItems: 'center' }}>
              {darkMode ? <Sun size={18} color="#f59e0b" /> : <Moon size={18} color="#64748b" />}
            </button>
            <button style={{ display: 'flex', alignItems: 'center', gap: '8px', backgroundColor: '#4f46e5', color: 'white', padding: '10px 16px', border: 'none', borderRadius: '10px', fontWeight: '600', cursor: 'pointer' }}>
              <Plus size={18} />
              <span>New Task</span>
            </button>
          </div>
        </header>

        {/* WORKSPACE: KANBAN COLUMNS */}
        <main style={{ flex: 1, padding: '24px', overflowY: 'auto', display: 'flex', gap: '20px' }}>
          
          {/* TO DO COLUMN */}
          <div style={{ flex: 1, backgroundColor: darkMode ? '#1e293b' : '#f1f5f9', borderRadius: '12px', padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px', minWidth: '280px' }}>
            <h3 style={{ margin: '0 0 10px 0', fontSize: '15px', fontWeight: 'bold', color: '#64748b' }}>📝 TO DO ({tasks.filter(t => t.status === 'todo').length})</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {tasks.filter(t => t.status === 'todo').map(task => (
                <div key={task.id} style={cardStyle(task.priority)}>
                  <span style={badgeStyle(task.priority)}>{task.priority}</span>
                  <h4 style={{ margin: 0, fontSize: '15px', fontWeight: '600' }}>{task.title}</h4>
                  <p style={{ margin: 0, fontSize: '13px', color: '#64748b', lineHeight: '1.4' }}>{task.desc}</p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px', color: '#94a3b8', marginTop: '5px' }}>
                    <Calendar size={12} /> <span>{task.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* IN PROGRESS COLUMN */}
          <div style={{ flex: 1, backgroundColor: darkMode ? '#1e293b' : '#f1f5f9', borderRadius: '12px', padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px', minWidth: '280px' }}>
            <h3 style={{ margin: '0 0 10px 0', fontSize: '15px', fontWeight: 'bold', color: '#3b82f6' }}>⚡ IN PROGRESS ({tasks.filter(t => t.status === 'in-progress').length})</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {tasks.filter(t => t.status === 'in-progress').map(task => (
                <div key={task.id} style={cardStyle(task.priority)}>
                  <span style={badgeStyle(task.priority)}>{task.priority}</span>
                  <h4 style={{ margin: 0, fontSize: '15px', fontWeight: '600' }}>{task.title}</h4>
                  <p style={{ margin: 0, fontSize: '13px', color: '#64748b', lineHeight: '1.4' }}>{task.desc}</p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px', color: '#94a3b8', marginTop: '5px' }}>
                    <Calendar size={12} /> <span>{task.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* DONE COLUMN */}
          <div style={{ flex: 1, backgroundColor: darkMode ? '#1e293b' : '#f1f5f9', borderRadius: '12px', padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px', minWidth: '280px' }}>
            <h3 style={{ margin: '0 0 10px 0', fontSize: '15px', fontWeight: 'bold', color: '#10b981' }}>✅ DONE ({tasks.filter(t => t.status === 'done').length})</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {tasks.filter(t => t.status === 'done').map(task => (
                <div key={task.id} style={cardStyle(task.priority)}>
                  <span style={badgeStyle(task.priority)}>{task.priority}</span>
                  <h4 style={{ margin: 0, fontSize: '15px', fontWeight: '600', textDecoration: 'line-through', color: '#94a3b8' }}>{task.title}</h4>
                  <p style={{ margin: 0, fontSize: '13px', color: '#94a3b8', lineHeight: '1.4' }}>{task.desc}</p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px', color: '#94a3b8', marginTop: '5px' }}>
                    <Calendar size={12} /> <span>{task.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </main>

      </div>
    </div>
  );
}