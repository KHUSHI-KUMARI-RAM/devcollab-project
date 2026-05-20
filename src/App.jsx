import React, { useState, useEffect } from 'react';
import { LayoutDashboard, BarChart2, Plus, Calendar, Sun, Moon, Trash2, ArrowRight, ArrowLeft, CheckCircle } from 'lucide-react';

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [taskPriority, setTaskPriority] = useState('Medium');
  const [darkMode, setDarkMode] = useState(false);

  // 1. LOCALSTORAGE SE DATA UTTHANA
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem('devcollab_tasks');
    if (savedTasks) {
      return JSON.parse(savedTasks);
    } else {
      return [
        { id: '1', title: 'Login Page UI Design', date: 'May 19', status: 'todo', priority: 'High' },
        { id: '2', title: 'Database Connectivity', date: 'May 19', status: 'todo', priority: 'Medium' },
        { id: '3', title: 'Sidebar & Navbar Customization', date: 'May 19', status: 'in-progress', priority: 'Low' },
        { id: '4', title: 'Project Setup with Vite', date: 'May 19', status: 'done', priority: 'High' }
      ];
    }
  });

  // 2. LOCALSTORAGE MEIN DATA SAVE KARNA
  useEffect(() => {
    localStorage.setItem('devcollab_tasks', JSON.stringify(tasks));
  }, [tasks]);

  // Naya task jodne wala function
  const handleAddTask = () => {
    if (!newTaskTitle.trim()) return;
    const newTask = {
      id: Date.now().toString(),
      title: newTaskTitle,
      date: 'May 20',
      status: 'todo',
      priority: taskPriority
    };
    setTasks([...tasks, newTask]);
    setNewTaskTitle('');
    setTaskPriority('Medium');
    setIsModalOpen(false);
  };

  // Task Delete karne wala function
  const handleDeleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  // 🔥 FRONTEND LOGIC: Task ka status (column) badalne wala function
  const handleMoveTask = (id, newStatus) => {
    const updatedTasks = tasks.map(task => {
      if (task.id === id) {
        return { ...task, status: newStatus }; // Status badal diya
      }
      return task;
    });
    setTasks(updatedTasks);
  };

  // Styles
  const containerStyle = {
    display: 'flex',
    height: '100vh',
    width: '100vw',
    backgroundColor: darkMode ? '#0f172a' : '#f8fafc',
    color: darkMode ? '#f8fafc' : '#0f172a',
    overflow: 'hidden',
    transition: 'all 0.3s ease'
  };

  const cardStyle = (priority) => ({
    backgroundColor: darkMode ? '#1e293b' : '#ffffff',
    padding: '14px',
    borderRadius: '10px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
    borderLeft: priority === 'High' ? '4px solid #ef4444' : priority === 'Medium' ? '4px solid #f59e0b' : '4px solid #10b981',
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    cursor: 'pointer'
  });

  // Action Button Style (Move Buttons)
  const moveBtnStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
    fontSize: '11px',
    fontWeight: '600',
    backgroundColor: darkMode ? '#334155' : '#f1f5f9',
    color: '#4f46e5',
    border: 'none',
    padding: '4px 8px',
    borderRadius: '4px',
    cursor: 'pointer',
    transition: 'all 0.2s'
  };

  return (
    <div style={containerStyle}>
      {/* 📁 SIDEBAR */}
      <aside style={{ width: '260px', backgroundColor: darkMode ? '#1e293b' : '#ffffff', padding: '24px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', borderRight: darkMode ? '1px solid #334155' : '1px solid #e2e8f0', transition: 'all 0.3s ease' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '32px' }}>
            <div style={{ backgroundColor: '#4f46e5', color: 'white', padding: '8px', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <LayoutDashboard size={24} />
            </div>
            <span style={{ fontWeight: 'bold', fontSize: '20px', color: darkMode ? '#ffffff' : '#1f2937' }}>DevCollab</span>
          </div>
          
          <nav style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <button style={{ display: 'flex', alignItems: 'center', gap: '12px', width: '100%', padding: '12px', borderRadius: '8px', border: 'none', backgroundColor: '#4f46e5', color: 'white', cursor: 'pointer', textAlign: 'left', fontWeight: '500' }}>
              <LayoutDashboard size={20} />
              <span>Kanban Board</span>
            </button>
            <button style={{ display: 'flex', alignItems: 'center', gap: '12px', width: '100%', padding: '12px', borderRadius: '8px', border: 'none', backgroundColor: 'transparent', color: '#64748b', cursor: 'pointer', textAlign: 'left', fontWeight: '500' }}>
              <BarChart2 size={20} />
              <span>Analytics</span>
            </button>
          </nav>
        </div>
        <div style={{ fontSize: '12px', color: '#94a3b8', paddingLeft: '8px' }}>© 2026 DevCollab Workspace</div>
      </aside>

      {/* 💻 MAIN CONTENT AREA */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        
        {/* 🗺️ NAVBAR */}
        <header style={{ height: '64px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 24px', borderBottom: darkMode ? '1px solid #334155' : '1px solid #e2e8f0', backgroundColor: darkMode ? '#1e2937' : '#ffffff', transition: 'all 0.3s ease' }}>
          <h1 style={{ fontSize: '20px', fontWeight: 'bold', margin: 0, color: darkMode ? '#ffffff' : '#1f2937' }}>Project Board</h1>
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
            <button onClick={() => setDarkMode(!darkMode)} style={{ padding: '8px', borderRadius: '50%', border: 'none', backgroundColor: darkMode ? '#334155' : '#f1f5f9', cursor: 'pointer', display: 'flex', alignItems: 'center' }}>
              {darkMode ? <Sun size={18} color="#f59e0b" /> : <Moon size={18} color="#64748b" />}
            </button>
            
            <button 
              onClick={() => setIsModalOpen(true)}
              style={{ display: 'flex', alignItems: 'center', gap: '8px', backgroundColor: '#4f46e5', color: 'white', padding: '8px 16px', borderRadius: '8px', border: 'none', cursor: 'pointer', fontWeight: '500' }}
            >
              <Plus size={18} />
              <span>New Task</span>
            </button>
          </div>
        </header>

        {/* 📊 BOARD COLUMNS */}
        <main style={{ flex: 1, padding: '24px', overflowY: 'auto', display: 'flex', gap: '24px' }}>
          {/* TO DO COLUMN */}
          <div style={{ flex: 1, backgroundColor: darkMode ? 'rgba(30,41,59,0.5)' : 'rgba(241,245,249,0.5)', padding: '16px', borderRadius: '12px', display: 'flex', flexDirection: 'column', gap: '16px', height: 'fit-content' }}>
            <h3 style={{ fontSize: '14px', fontWeight: '600', color: '#64748b', margin: 0, display: 'flex', alignItems: 'center', gap: '6px' }}>📝 TO DO ({tasks.filter(t => t.status === 'todo').length})</h3>
            {tasks.filter(t => t.status === 'todo').map(task => (
              <div key={task.id} style={cardStyle(task.priority)}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '11px', fontWeight: '600', color: task.priority === 'High' ? '#ef4444' : task.priority === 'Medium' ? '#f59e0b' : '#10b981', textTransform: 'uppercase' }}>{task.priority}</span>
                  <Trash2 size={14} color="#64748b" style={{ cursor: 'pointer' }} onClick={() => handleDeleteTask(task.id)} />
                </div>
                <h4 style={{ fontSize: '15px', fontWeight: '600', margin: '4px 0 12px 0', color: darkMode ? '#ffffff' : '#1f2937' }}>{task.title}</h4>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '4px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: '#94a3b8' }}>
                    <Calendar size={12} /> <span>{task.date}</span>
                  </div>
                  {/* Button to Move to In Progress */}
                  <button onClick={() => handleMoveTask(task.id, 'in-progress')} style={moveBtnStyle}>
                    <span>Start</span> <ArrowRight size={12} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* IN PROGRESS COLUMN */}
          <div style={{ flex: 1, backgroundColor: darkMode ? 'rgba(30,41,59,0.5)' : 'rgba(241,245,249,0.5)', padding: '16px', borderRadius: '12px', display: 'flex', flexDirection: 'column', gap: '16px', height: 'fit-content' }}>
            <h3 style={{ fontSize: '14px', fontWeight: '600', color: '#64748b', margin: 0, display: 'flex', alignItems: 'center', gap: '6px' }}>⚡ IN PROGRESS ({tasks.filter(t => t.status === 'in-progress').length})</h3>
            {tasks.filter(t => t.status === 'in-progress').map(task => (
              <div key={task.id} style={cardStyle(task.priority)}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '11px', fontWeight: '600', color: task.priority === 'High' ? '#ef4444' : task.priority === 'Medium' ? '#f59e0b' : '#10b981', textTransform: 'uppercase' }}>{task.priority}</span>
                  <Trash2 size={14} color="#64748b" style={{ cursor: 'pointer' }} onClick={() => handleDeleteTask(task.id)} />
                </div>
                <h4 style={{ fontSize: '15px', fontWeight: '600', margin: '4px 0 12px 0', color: darkMode ? '#ffffff' : '#1f2937' }}>{task.title}</h4>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '4px' }}>
                  {/* Move Back to Todo */}
                  <button onClick={() => handleMoveTask(task.id, 'todo')} style={moveBtnStyle}>
                    <ArrowLeft size={12} /> <span>Back</span>
                  </button>
                  {/* Move Forward to Done */}
                  <button onClick={() => handleMoveTask(task.id, 'done')} style={moveBtnStyle}>
                    <span>Done</span> <ArrowRight size={12} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* DONE COLUMN */}
          <div style={{ flex: 1, backgroundColor: darkMode ? 'rgba(30,41,59,0.5)' : 'rgba(241,245,249,0.5)', padding: '16px', borderRadius: '12px', display: 'flex', flexDirection: 'column', gap: '16px', height: 'fit-content' }}>
            <h3 style={{ fontSize: '14px', fontWeight: '600', color: '#64748b', margin: 0, display: 'flex', alignItems: 'center', gap: '6px' }}>✅ DONE ({tasks.filter(t => t.status === 'done').length})</h3>
            {tasks.filter(t => t.status === 'done').map(task => (
              <div key={task.id} style={cardStyle(task.priority)}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '11px', fontWeight: '600', color: task.priority === 'High' ? '#ef4444' : task.priority === 'Medium' ? '#f59e0b' : '#10b981', textTransform: 'uppercase' }}>{task.priority}</span>
                  <Trash2 size={14} color="#64748b" style={{ cursor: 'pointer' }} onClick={() => handleDeleteTask(task.id)} />
                </div>
                <h4 style={{ fontSize: '15px', fontWeight: '600', margin: '4px 0 12px 0', color: darkMode ? '#ffffff' : '#1f2937', textDecoration: 'line-through', opacity: 0.6 }}>{task.title}</h4>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '4px' }}>
                  {/* Move Back to In Progress */}
                  <button onClick={() => handleMoveTask(task.id, 'in-progress')} style={moveBtnStyle}>
                    <ArrowLeft size={12} /> <span>Undo</span>
                  </button>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '12px', color: '#10b981', fontWeight: '500' }}>
                    <CheckCircle size={14} /> Finished
                  </div>
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>

      {/* 🌟 Pop-up Box (Modal) */}
      {isModalOpen && (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000 }}>
          <div style={{ backgroundColor: '#fff', padding: '24px', borderRadius: '12px', width: '350px', boxShadow: '0 4px 20px rgba(0,0,0,0.15)' }}>
            <h3 style={{ margin: '0 0 16px 0', fontSize: '18px', color: '#1f2937', fontFamily: 'sans-serif' }}>Add New Task</h3>
            
            <input 
              type="text" 
              placeholder="Enter task title..." 
              value={newTaskTitle}
              onChange={(e) => setNewTaskTitle(e.target.value)}
              style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #d1d5db', marginBottom: '16px', boxSizing: 'border-box', color: '#000000' }}
            />

            <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', color: '#4b5563', fontFamily: 'sans-serif' }}>Select Priority:</label>
            <select 
              value={taskPriority} 
              onChange={(e) => setTaskPriority(e.target.value)}
              style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #d1d5db', marginBottom: '20px', boxSizing: 'border-box', color: '#000000', backgroundColor: '#fff' }}
            >
              <option value="High">🔴 High</option>
              <option value="Medium">🟡 Medium</option>
              <option value="Low">🟢 Low</option>
            </select>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
              <button 
                onClick={() => setIsModalOpen(false)}
                style={{ padding: '8px 16px', borderRadius: '6px', border: '1px solid #d1d5db', backgroundColor: '#f3f4f6', color: '#000000', cursor: 'pointer' }}
              >
                Cancel
              </button>
              <button 
                onClick={handleAddTask}
                style={{ padding: '8px 16px', borderRadius: '6px', border: 'none', backgroundColor: '#4f46e5', color: 'white', cursor: 'pointer' }}
              >
                Save Task
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}