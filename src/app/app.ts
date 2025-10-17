import { Component, signal, computed } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TaskService } from './services/task.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  // Injecter le service (comme useContext ou un hook personnalisé en React)
  taskService = new TaskService();

  // État local pour le formulaire
  newTaskTitle = signal('');
  newTaskDescription = signal('');

  // Computed signal pour les statistiques (comme useMemo en React)
  stats = computed(() => this.taskService.getTaskStats());

  onSubmit(): void {
    const title = this.newTaskTitle().trim();
    const description = this.newTaskDescription().trim();

    if (title) {
      this.taskService.addTask(title, description);
      this.newTaskTitle.set('');
      this.newTaskDescription.set('');
    }
  }

  toggleTask(id: number): void {
    this.taskService.toggleTaskCompletion(id);
  }

  deleteTask(id: number): void {
    this.taskService.deleteTask(id);
  }
}
