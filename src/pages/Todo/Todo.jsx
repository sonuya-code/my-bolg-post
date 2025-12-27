import React, { useState, useEffect } from 'react';
import '../Pages.css';
import { supabase } from '../../lib/supabase';
import { useNavigate } from 'react-router-dom';

const Todo = ({ user }) => {
  const navigate = useNavigate();
  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState('');
  const [filter, setFilter] = useState('all');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // If auth not yet checked, show loading state — don't redirect
    if (user === undefined) {
      setIsLoading(true);
      return;
    }

    // If auth checked and user is null, send to signin
    if (user === null) {
      navigate('/signin');
      return;
    }

    setIsLoading(true);
    setError(null);

    const fetchTodos = async () => {
      try {
        const { data, error } = await supabase
          .from('todos')
          .select('id, text, completed, created_at')
          .eq('user_id', user.id)
          .order('created_at', { ascending: false });

        if (error) throw error;
        const mapped = (data || []).map((r) => ({
          id: r.id,
          text: r.text,
          completed: r.completed,
          createdAt: new Date(r.created_at).toLocaleString(),
        }));
        setTodos(mapped);
      } catch (err) {
        console.error('Fetch todos error:', err);
        // Provide helpful guidance if table doesn't exist or RLS blocks access
        if (err?.message?.toLowerCase?.().includes('permission denied') || err?.message?.toLowerCase?.().includes('row')) {
          setError('Could not load tasks: check that the `todos` table and RLS policies exist and allow access for the signed-in user. See SUPABASE-TODOS.md for SQL to create the table and policies.');
        } else if (err?.message?.toLowerCase?.().includes('does not exist') || err?.message?.toLowerCase?.includes('relation')) {
          setError('Could not load tasks: the `todos` table does not exist. Run the SQL in SUPABASE-TODOS.md to create it.');
        } else {
          setError('Could not load tasks');
        }
      } finally {
        setIsLoading(false);
      }
    };

    fetchTodos();

    // Optional: realtime subscription for the user's todos
    const channel = supabase
      .channel('public:todos')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'todos', filter: `user_id=eq.${user.id}` }, (payload) => {
        // Re-fetch on changes for simplicity
        fetchTodos();
      })
      .subscribe();

    return () => {
      channel.unsubscribe();
    };
  }, [user, navigate]);

  const handleAddTodo = async (e) => {
    e.preventDefault();
    if (!newTodo.trim()) return;
    setIsLoading(true);
    try {
      const { data, error } = await supabase
        .from('todos')
        .insert({ user_id: user.id, text: newTodo.trim() })
        .select()
        .single();

      if (error) throw error;

      setTodos(prev => [{ id: data.id, text: data.text, completed: data.completed, createdAt: new Date(data.created_at).toLocaleString() }, ...prev]);
      setNewTodo('');
    } catch (err) {
      console.error('Add todo error:', err);
      if (err?.message?.toLowerCase?.().includes('permission denied') || err?.message?.toLowerCase?.().includes('row')) {
        setError('Could not add task: check `todos` table and RLS policies for access. See SUPABASE-TODOS.md');
      } else if (err?.message?.toLowerCase?.().includes('does not exist') || err?.message?.toLowerCase?.().includes('relation')) {
        setError('Could not add task: the `todos` table does not exist. Run SUPABASE-TODOS.md');
      } else {
        setError('Could not add task');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleToggleTodo = async (id, current) => {
    try {
      const { data, error } = await supabase
        .from('todos')
        .update({ completed: !current })
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      setTodos((prev) => prev.map(t => t.id === id ? { ...t, completed: data.completed } : t));
    } catch (err) {
      console.error('Toggle error:', err);
      if (err?.message?.toLowerCase?.().includes('permission denied') || err?.message?.toLowerCase?.().includes('row')) {
        setError('Could not update task: check `todos` table and RLS policies for access. See SUPABASE-TODOS.md');
      } else if (err?.message?.toLowerCase?.().includes('does not exist') || err?.message?.toLowerCase?.includes('relation')) {
        setError('Could not update task: the `todos` table does not exist. Run SUPABASE-TODOS.md');
      } else {
        setError('Could not update task');
      }
    }
  };

  const handleDeleteTodo = async (id) => {
    try {
      const { error } = await supabase.from('todos').delete().eq('id', id);
      if (error) throw error;
      setTodos((prev) => prev.filter(t => t.id !== id));
    } catch (err) {
      console.error('Delete error:', err);
      if (err?.message?.toLowerCase?.().includes('permission denied') || err?.message?.toLowerCase?.().includes('row')) {
        setError('Could not delete task: check `todos` table and RLS policies for access. See SUPABASE-TODOS.md');
      } else if (err?.message?.toLowerCase?.().includes('does not exist') || err?.message?.toLowerCase?.includes('relation')) {
        setError('Could not delete task: the `todos` table does not exist. Run SUPABASE-TODOS.md');
      } else {
        setError('Could not delete task');
      }
    }
  };

  const filteredTodos = todos.filter(todo => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  const completedCount = todos.filter(todo => todo.completed).length;
  const activeCount = todos.length - completedCount;

  return (
    <div className="page-container">
      <div className="page-header">
        <h1 className="page-title">My Todo List</h1>
        <p className="page-subtitle">Stay organized and productive</p>
        {error && <div className="error-message">{error}</div>}
      </div>

      <div className="todo-container">
        {/* Todo Stats */}
        <div className="todo-stats">
          <div className="stat-card">
            <div className="stat-value">{todos.length}</div>
            <div className="stat-label">Total Tasks</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">{activeCount}</div>
            <div className="stat-label">Active</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">{completedCount}</div>
            <div className="stat-label">Completed</div>
          </div>
        </div>

        {/* Add Todo Form */}
        <form onSubmit={handleAddTodo} className="todo-form">
          <div className="input-group">
            <input
              type="text"
              value={newTodo}
              onChange={(e) => setNewTodo(e.target.value)}
              placeholder="What needs to be done?"
              className="todo-input"
            />
            <button type="submit" className="btn btn-primary" disabled={isLoading}>
              Add Task
            </button>
          </div>
        </form>

        {/* Filter Buttons */}
        <div className="filter-buttons">
          <button
            onClick={() => setFilter('all')}
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
          >
            All ({todos.length})
          </button>
          <button
            onClick={() => setFilter('active')}
            className={`filter-btn ${filter === 'active' ? 'active' : ''}`}
          >
            Active ({activeCount})
          </button>
          <button
            onClick={() => setFilter('completed')}
            className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
          >
            Completed ({completedCount})
          </button>
        </div>

        {/* Todo List */}
        <div className="todo-list">
          {isLoading ? (
            <div className="loading-state">
              <div className="loading-spinner"></div>
              <p>Loading your tasks...</p>
            </div>
          ) : filteredTodos.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">📭</div>
              <h3>No tasks found</h3>
              <p>{filter === 'all' 
                ? 'Add your first task using the form above!' 
                : `No ${filter} tasks found`}
              </p>
            </div>
          ) : (
            filteredTodos.map(todo => (
              <div 
                key={todo.id} 
                className={`todo-item ${todo.completed ? 'completed' : ''}`}>
                <div className="todo-checkbox" onClick={() => handleToggleTodo(todo.id, todo.completed)}>
                  {todo.completed ? '✓' : ''}
                </div>
                <div className="todo-content">
                  <div className="todo-text">{todo.text}</div>
                  <div className="todo-date">Created: {todo.createdAt}</div>
                </div>
                <button 
                  onClick={() => handleDeleteTodo(todo.id)}
                  className="todo-delete-btn"
                  aria-label="Delete task"
                >
                  ×
                </button>
              </div>
            ))
          )}
        </div>

        {/* Tips Section */}
        <div className="todo-tips">
          <h3>💡 Tips for Productivity</h3>
          <ul>
            <li>Break large tasks into smaller, manageable steps</li>
            <li>Prioritize tasks using the Eisenhower Matrix</li>
            <li>Review and update your todo list daily</li>
            <li>Celebrate completed tasks!</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Todo;