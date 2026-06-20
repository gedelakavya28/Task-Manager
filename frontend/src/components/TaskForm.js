import React, { useState } from 'react';
import { Form, Button, Alert } from 'react-bootstrap';
import { taskService } from '../services/api';

const TaskForm = ({ task = null, onTaskCreated, onTaskUpdated, onCancel }) => {
  const [formData, setFormData] = useState({
    title: task?.title || '',
    description: task?.description || '',
    deadline: task?.deadline || '',
    priority: task?.priority || 'medium'
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!formData.title.trim()) {
      setError('Task title is required');
      return;
    }

    try {
      setLoading(true);
      if (task) {
        await taskService.updateTask(task.id, formData);
        onTaskUpdated?.({ ...task, ...formData });
      } else {
        const response = await taskService.createTask(formData);
        onTaskCreated?.(response.data);
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to save task');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Form onSubmit={handleSubmit}>
      {error && <Alert variant="danger">{error}</Alert>}

      <Form.Group className="mb-3">
        <Form.Label>Task Title</Form.Label>
        <Form.Control
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="Enter task title"
          required
        />
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Description</Form.Label>
        <Form.Control
          as="textarea"
          rows={3}
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Enter task description (optional)"
        />
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Deadline</Form.Label>
        <Form.Control
          type="date"
          name="deadline"
          value={formData.deadline}
          onChange={handleChange}
        />
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Priority</Form.Label>
        <Form.Select
          name="priority"
          value={formData.priority}
          onChange={handleChange}
        >
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </Form.Select>
      </Form.Group>

      <div className="d-flex gap-2">
        <Button
          variant="primary"
          type="submit"
          disabled={loading}
          className="flex-grow-1"
        >
          {loading ? 'Saving...' : task ? 'Update Task' : 'Create Task'}
        </Button>
        {onCancel && (
          <Button variant="secondary" onClick={onCancel}>
            Cancel
          </Button>
        )}
      </div>
    </Form>
  );
};

export default TaskForm;
