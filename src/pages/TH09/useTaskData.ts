import { useState, useEffect } from 'react';
import moment from 'moment';

export type TaskStatus = 'Todo' | 'In Progress' | 'Done';
export type TaskPriority = 'High' | 'Medium' | 'Low';

export interface Task {
  id: string;
  title: string;
  description: string;
  deadline: string;
  priority: TaskPriority;
  status: TaskStatus;
  tags: string[];
}

export const useTaskData = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const savedTasks = localStorage.getItem('th09_tasks');
    if (savedTasks) {
      try {
        setTasks(JSON.parse(savedTasks));
      } catch (e) {
        console.error('Failed to parse tasks', e);
      }
    }
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('th09_tasks', JSON.stringify(tasks));
    }
  }, [tasks, isLoaded]);

  const addTask = (task: Omit<Task, 'id'>) => {
    const newTask = {
      ...task,
      id: Date.now().toString() + Math.random().toString(36).substring(2),
    };
    setTasks((prev) => [...prev, newTask]);
  };

  const updateTask = (id: string, updatedTask: Partial<Task>) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, ...updatedTask } : t)));
  };

  const deleteTask = (id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const moveTask = (sourceId: string, destinationStatus: TaskStatus, destinationIndex: number) => {
    setTasks((prevTasks) => {
      const taskIndex = prevTasks.findIndex((t) => t.id === sourceId);
      if (taskIndex === -1) return prevTasks;

      const newTasks = [...prevTasks];
      const [movedTask] = newTasks.splice(taskIndex, 1);
      movedTask.status = destinationStatus;

      let insertIndex = newTasks.length;
      let currentDestinationCount = 0;

      if (destinationIndex === 0) {
        const firstIndex = newTasks.findIndex((t) => t.status === destinationStatus);
        insertIndex = firstIndex !== -1 ? firstIndex : newTasks.length;
      } else {
        for (let i = 0; i < newTasks.length; i++) {
          if (newTasks[i].status === destinationStatus) {
            currentDestinationCount++;
            if (currentDestinationCount === destinationIndex) {
              insertIndex = i + 1;
              break;
            }
          }
        }
      }

      newTasks.splice(insertIndex, 0, movedTask);
      return newTasks;
    });
  };

  const stats = {
    total: tasks.length,
    completed: tasks.filter((t) => t.status === 'Done').length,
    overdue: tasks.filter((t) => t.status !== 'Done' && moment().isAfter(moment(t.deadline), 'day')).length,
  };

  return {
    tasks,
    addTask,
    updateTask,
    deleteTask,
    moveTask,
    stats,
  };
};
