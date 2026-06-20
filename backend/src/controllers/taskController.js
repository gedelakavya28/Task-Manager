const pool = require('../config/database');

const getTasks = async (req, res) => {
  try {
    const [tasks] = await pool.query(
      'SELECT * FROM tasks WHERE user_id = ? ORDER BY created_at DESC',
      [req.userId]
    );

    res.json(tasks);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch tasks' });
  }
};

const createTask = async (req, res) => {
  try {
    const { title, description, deadline, priority } = req.body;

    if (!title) {
      return res.status(400).json({ error: 'Title is required' });
    }

    const [result] = await pool.query(
      'INSERT INTO tasks (user_id, title, description, deadline, priority, status) VALUES (?, ?, ?, ?, ?, ?)',
      [req.userId, title, description || null, deadline || null, priority || 'medium', 'pending']
    );

    res.status(201).json({
      id: result.insertId,
      user_id: req.userId,
      title,
      description,
      deadline,
      priority,
      status: 'pending',
      created_at: new Date()
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to create task' });
  }
};

const updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, deadline, priority, status } = req.body;

    // Verify task belongs to user
    const [task] = await pool.query(
      'SELECT * FROM tasks WHERE id = ? AND user_id = ?',
      [id, req.userId]
    );

    if (task.length === 0) {
      return res.status(404).json({ error: 'Task not found' });
    }

    await pool.query(
      'UPDATE tasks SET title = ?, description = ?, deadline = ?, priority = ?, status = ? WHERE id = ?',
      [title, description, deadline, priority, status, id]
    );

    res.json({ success: true, message: 'Task updated' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update task' });
  }
};

const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;

    // Verify task belongs to user
    const [task] = await pool.query(
      'SELECT * FROM tasks WHERE id = ? AND user_id = ?',
      [id, req.userId]
    );

    if (task.length === 0) {
      return res.status(404).json({ error: 'Task not found' });
    }

    await pool.query('DELETE FROM tasks WHERE id = ?', [id]);

    res.json({ success: true, message: 'Task deleted' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete task' });
  }
};

const reorderTasks = async (req, res) => {
  try {
    const { tasks } = req.body;

    if (!Array.isArray(tasks)) {
      return res.status(400).json({ error: 'Invalid request' });
    }

    // Update order for each task
    for (let i = 0; i < tasks.length; i++) {
      await pool.query(
        'UPDATE tasks SET task_order = ? WHERE id = ? AND user_id = ?',
        [i, tasks[i].id, req.userId]
      );
    }

    res.json({ success: true, message: 'Tasks reordered' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to reorder tasks' });
  }
};

module.exports = {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
  reorderTasks
};
