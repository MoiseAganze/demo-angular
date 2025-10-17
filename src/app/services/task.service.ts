import { Injectable, signal } from '@angular/core';
import { Task } from '../models/task.model';

@Injectable({
  providedIn: 'root'
})
export class TaskService {
  // Signal pour gérer la liste des tâches (comme useState en React)
  private tasksSignal = signal<Task[]>([
    {
      id: 1,
      title: 'Apprendre Angular',
      description: 'Comprendre les concepts de base d\'Angular',
      completed: false,
      createdAt: new Date()
    },
    {
      id: 2,
      title: 'Créer un composant',
      description: 'Créer mon premier composant Angular',
      completed: true,
      createdAt: new Date()
    }
  ]);

  // Exposer le signal en lecture seule
  tasks = this.tasksSignal.asReadonly();

  private nextId = 3;

  addTask(title: string, description: string): void {
    const newTask: Task = {
      id: this.nextId++,
      title,
      description,
      completed: false,
      createdAt: new Date()
    };

    this.tasksSignal.update(tasks => [...tasks, newTask]);
  }

  toggleTaskCompletion(id: number): void {
    this.tasksSignal.update(tasks =>
      tasks.map(task =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  }

  deleteTask(id: number): void {
    this.tasksSignal.update(tasks => tasks.filter(task => task.id !== id));
  }

  getTaskStats() {
    const allTasks = this.tasksSignal();
    return {
      total: allTasks.length,
      completed: allTasks.filter(t => t.completed).length,
      pending: allTasks.filter(t => !t.completed).length
    };
  }
}
