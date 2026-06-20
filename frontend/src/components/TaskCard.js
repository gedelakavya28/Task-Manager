import React, { useState } from 'react';
import { Card, Button, Badge, Modal, Alert } from 'react-bootstrap';
import { taskService } from '../services/api';
import TaskForm from './TaskForm';
import './TaskCard.css';

const TaskCard = ({ task, onUpdate, onDelete }) => {
  const [showEditModal, setShowEditModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

 const handleStatusChange = async () => {
    try {
      setLoading(true);
      setError('');
      const newStatus = task.status === 'PENDING' || task.status === 'COMPLETED'
        ? (task.status === 'PENDING' ? 'COMPLETED' : 'PENDING')
        : (task.status === 'pending' ? 'completed' : 'pending'); 
      await taskService.updateTask(task.id, { status: newStatus });     
      onUpdate({ ...task, status: newStatus });
    } catch (err) {
      setError('Failed to update status');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        setLoading(true);
        setError('');
        await taskService.deleteTask(task.id);
        onDelete(task.id);
      } catch (err) {
        setError('Failed to delete task');
      } finally {
        setLoading(false);
      }
    }
  };

  const handleTaskUpdated = (updatedTask) => {
    onUpdate(updatedTask);
    setShowEditModal(false);
  };

  const priorityVariant = {
    low: 'info',
    medium: 'warning',
    high: 'danger'
  };

  const isOverdue =
    task.deadline &&
    new Date(task.deadline) < new Date() &&
    task.status === 'pending';

  return (
    <>
      {error && <Alert variant="danger" className="mb-2">{error}</Alert>}
      <Card
        className={`task-card ${task.status === 'completed' ? 'completed' : ''} ${
          isOverdue ? 'overdue' : ''
        }`}
      >
        <Card.Body className="d-flex justify-content-between align-items-start">
          <div className="task-content flex-grow-1">
            <div className="d-flex align-items-center gap-2 mb-2">
              <input
                type="checkbox"
                checked={task.status === 'completed'}
                onChange={handleStatusChange}
                onMouseDown={(e) => e.stopPropagation()}
                disabled={loading}
                className="task-checkbox"
              />
              <h5 className={`mb-0 ${task.status === 'completed' ? 'text-muted' : ''}`}>
                {task.title}
              </h5>
              {isOverdue && (
                <Badge bg="danger" className="ms-2">
                  Overdue
                </Badge>
              )}
            </div>

            {task.description && (
              <p className="text-muted mb-2">{task.description}</p>
            )}

            <div className="task-meta d-flex gap-3 flex-wrap">
              {task.deadline && (
                <small className="text-muted">
                  📅 {new Date(task.deadline).toLocaleDateString()}
                </small>
              )}
              {task.priority && (
                <Badge bg={priorityVariant[task.priority]}>
                  {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
                </Badge>
              )}
            </div>
          </div>

          <div className="task-actions d-flex gap-2">
            <Button
              variant="outline-primary"
              size="sm"
              onMouseDown={(e) => e.stopPropagation()}
              onClick={() => setShowEditModal(true)}
              disabled={loading}
            >
              Edit
            </Button>
            <Button
              variant="outline-danger"
              size="sm"
              onMouseDown={(e) => e.stopPropagation()}
              onClick={handleDelete}
              disabled={loading}
            >
              Delete
            </Button>
          </div>
        </Card.Body>
      </Card>

      <Modal show={showEditModal} onHide={() => setShowEditModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Edit Task</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <TaskForm
            task={task}
            onTaskUpdated={handleTaskUpdated}
            onCancel={() => setShowEditModal(false)}
          />
        </Modal.Body>
      </Modal>
    </>
  );
};

export default TaskCard;
