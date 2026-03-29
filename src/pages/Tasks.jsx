import { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './Tasks.css';

const Tasks = () => {
  const [tasks, setTasks] = useState([]);
  const [task, setTask] = useState({ title: '', description: '' });
  const [editId, setEditId] = useState(null);
  const navigate = useNavigate();

  const token = localStorage.getItem('token');
  const headers = { Authorization: `Bearer ${token}` };

  const getTasks = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/tasks', {
        headers,
      });
      setTasks(res.data);
    } catch (err) {
      alert('Session expired, please login again');
      navigate('/');
    }
  };

  useEffect(() => {
    if (!token) {
      navigate('/');
      return;
    }
    getTasks();
  }, []);

  const onChange = (e, key) => {
    setTask({ ...task, [key]: e.target.value });
  };

  const onBtnClick = async () => {
    if (!task.title) {
      alert('Please enter a Title');
      return;
    }
    try {
      if (editId) {
        await axios.put(`http://localhost:5000/api/tasks/${editId}`, task, {
          headers,
        });
        setEditId(null);
      } else {
        await axios.post('http://localhost:5000/api/tasks', task, { headers });
      }
      setTask({ title: '', description: '' });
      getTasks();
    } catch (err) {
      alert('Failed to save task');
    }
  };

  const onEditClick = t => {
    setEditId(t._id);
    setTask({ title: t.title, description: t.description });
  };

  const deleteTask = async id => {
    try {
      await axios.delete(`http://localhost:5000/api/tasks/${id}`, { headers });
      getTasks();
    } catch (err) {
      alert('Failed to Delete');
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    navigate('/');
  };

  return (
    <div className="container">
      <div className="task-display">
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <h2>My Tasks</h2>
          <button className="logout-btn" onClick={logout}>
            Logout
          </button>
        </div>
        <div className="add-task-field">
          <input
            type="text"
            placeholder="Task title"
            value={task.title}
            onChange={e => onChange(e, 'title')}
          />
          <input
            type="text"
            placeholder="Description"
            value={task.description}
            onChange={e => onChange(e, 'description')}
          />
          <button onClick={onBtnClick}>
            {editId ? 'Update Task' : 'Add Task'}
          </button>
        </div>
        <div className="my-task">
          {tasks.map(t => (
            <div key={t._id} className="task-item">
              <div>
                <div className="task-title">{t.title}</div>
                <div className="task-desc">{t.description}</div>
              </div>
              <div className="task-actions">
                <button className="edit-btn" onClick={() => onEditClick(t)}>
                  Edit
                </button>
                <button
                  className="delete-btn"
                  onClick={() => deleteTask(t._id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Tasks;
