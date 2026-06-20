import React, { useState, useEffect } from 'react';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';
import { Container, Button, Card, Modal } from 'react-bootstrap';
import { taskService } from '../services/api';
import TaskForm from '../components/TaskForm';
import TaskCard from '../components/TaskCard';
import './Tasks.css';

const Tasks = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const response = await taskService.getTasks();
      setTasks(response.data);
    } catch (err) {
      setError('Failed to load tasks');
    } finally {
      setLoading(false);
    }
  };

  const handleTaskCreated = (newTask) => {
    setTasks(prevTasks => [newTask, ...prevTasks]);
    setShowModal(false);
  };

  const handleTaskUpdated = async (updatedTask) => {
    setTasks(prevTasks =>
      prevTasks.map(t => (t.id === updatedTask.id ? updatedTask : t))
    );
  };

  const handleTaskDeleted = async (taskId) => {
    setTasks(prevTasks => prevTasks.filter(t => t.id !== taskId));
  };

  const handleDragEnd = async (result) => {
    const { source, destination } = result;

    if (!destination) return;
    if (
      source.index === destination.index &&
      source.droppableId === destination.droppableId
    ) {
      return;
    }

    const newTasks = Array.from(tasks);
    const [draggedTask] = newTasks.splice(source.index, 1);
    newTasks.splice(destination.index, 0, draggedTask);

    setTasks(newTasks);

    try {
      await taskService.reorderTasks(newTasks);
    } catch (err) {
      setError('Failed to reorder tasks');
      fetchTasks(); // Reload on error
    }
  };

  const getFilteredTasks = () => {
    if (filter === 'all') return tasks;
    if (filter === 'active') return tasks.filter(t => t.status === 'pending');
    if (filter === 'completed') return tasks.filter(t => t.status === 'completed');
    return tasks;
  };

  const filteredTasks = getFilteredTasks();

  if (loading) {
    return <Container className="mt-5"><p>Loading tasks...</p></Container>;
  }

  return (
    <Container className="tasks-container py-5">
      <div className="tasks-header mb-4">
        <div>
          <h1>My Tasks</h1>
          <p className="text-muted">Manage and organize your daily tasks</p>
        </div>
        <Button
          variant="primary"
          size="lg"
          onClick={() => setShowModal(true)}
          className="btn-add-task"
        >
          + Add New Task
        </Button>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      <div className="filter-buttons mb-4">
        <Button
          variant={filter === 'all' ? 'primary' : 'outline-primary'}
          onClick={() => setFilter('all')}
        >
          All Tasks ({tasks.length})
        </Button>
        <Button
          variant={filter === 'active' ? 'primary' : 'outline-primary'}
          onClick={() => setFilter('active')}
        >
          Active ({tasks.filter(t => t.status === 'pending').length})
        </Button>
        <Button
          variant={filter === 'completed' ? 'primary' : 'outline-primary'}
          onClick={() => setFilter('completed')}
        >
          Completed ({tasks.filter(t => t.status === 'completed').length})
        </Button>
      </div>

      <DragDropContext onDragEnd={handleDragEnd}>
        <Droppable droppableId="tasks">
          {(provided, snapshot) => (
            <div
              {...provided.droppableProps}
              ref={provided.innerRef}
              className={`tasks-list ${snapshot.isDraggingOver ? 'dragging-over' : ''}`}
            >
              {filteredTasks.length === 0 ? (
                <Card className="text-center py-5">
                  <Card.Body>
                    <p className="text-muted">
                      {filter === 'all'
                        ? 'No tasks yet. Create one to get started!'
                        : `No ${filter} tasks.`}
                    </p>
                  </Card.Body>
                </Card>
              ) : (
                filteredTasks.map((task, index) => (
                  <Draggable key={task.id} draggableId={String(task.id)} index={index}>
                    {(provided, snapshot) => (
                      <div
                        ref={provided.innerRef}
                        {...provided.draggableProps}
                        {...provided.dragHandleProps}
                        className={snapshot.isDragging ? 'dragging' : ''}
                      >
                        <TaskCard
                          task={task}
                          onUpdate={handleTaskUpdated}
                          onDelete={handleTaskDeleted}
                        />
                      </div>
                    )}
                  </Draggable>
                ))
              )}
              {provided.placeholder}
            </div>
          )}
        </Droppable>
      </DragDropContext>

      <Modal show={showModal} onHide={() => setShowModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Create New Task</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <TaskForm onTaskCreated={handleTaskCreated} />
        </Modal.Body>
      </Modal>
    </Container>
  );
};

export default Tasks;
