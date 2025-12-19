// Jomarie O. Fajardo
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { RouterOutlet, Router } from '@angular/router';
   

interface Task {
  name: string;
  completed: boolean;
  isEditing: boolean;
  editName: string;
}

const STORAGE_KEY = 'todoListTasks';
const DELETED_STORAGE_KEY = 'deletedTasks'; 

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule],
})
export class HomePage implements OnInit {

  newTaskTitle: string = ''; 
  
  tasks: Task[] = [];
  deletedTasks: Task[] = []; 
  
  openModal: boolean = false;
  modalIsOpen: boolean = true; 

  constructor(private router: Router) { } 

  

  ngOnInit() {
    
  }

  ionViewWillEnter() {
    this.loadTasksFromStorage();
    this.loadDeletedTasksFromStorage(); 
  }

  goToTasks() {
    this.router.navigate(['/tasks']);
  }
  
  goToArchive() {
    this.router.navigate(['/archive']);
  }

  addTask() {
    if (this.newTaskTitle.trim().length > 0) { 
      this.tasks.push({
        name: this.newTaskTitle.trim(),
        completed: false,
        isEditing: false,
        editName: this.newTaskTitle.trim(),
      });
      this.newTaskTitle = ''; 
      this.saveTasksToStorage();
    }
  }

  archiveTask(index: number) { 
    const archivedTask = this.tasks.splice(index, 1)[0]; 
    this.deletedTasks.push(archivedTask); 
    this.saveTasksToStorage();
    this.saveDeletedTasksToStorage(); 
  }

  editTask(index: number) {
    this.tasks.forEach((t) => (t.isEditing = false));
    const task = this.tasks[index];
    task.isEditing = true;
    task.editName = task.name;
  }

  saveTask(index: number) {
    const task = this.tasks[index];
    if (task.editName.trim().length > 0) {
      task.name = task.editName.trim();
      task.isEditing = false;
      this.saveTasksToStorage();
    }
  }

  private loadTasksFromStorage() {
    try {
      const storedTasks = localStorage.getItem(STORAGE_KEY);
      if (storedTasks) {
        this.tasks = JSON.parse(storedTasks) as Task[];
      } else {
        this.tasks = [];
        this.saveTasksToStorage();
      }
    } catch (e) {
      console.error('Could not load tasks from LocalStorage, loading default data.', e);
      this.tasks = [];
    }
  }

  private loadDeletedTasksFromStorage() {
    try {
      const storedDeletedTasks = localStorage.getItem(DELETED_STORAGE_KEY);
      if (storedDeletedTasks) {
        this.deletedTasks = JSON.parse(storedDeletedTasks) as Task[];
      } else {
        this.deletedTasks = [];
      }
    } catch (e) {
      console.error('Could not load deleted tasks from LocalStorage.', e);
      this.deletedTasks = [];
    }
  }

  private saveTasksToStorage() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.tasks));
    } catch (e) {
      console.error('Could not save tasks to LocalStorage', e);
    }
  }

  private saveDeletedTasksToStorage() {
    try {
      localStorage.setItem(
        DELETED_STORAGE_KEY,
        JSON.stringify(this.deletedTasks)
      );
    } catch (e) {
      console.error('Could not save deleted tasks to LocalStorage', e);
    }
  }

  toggleTaskCompleted(index: number) {
    this.tasks[index].completed = !this.tasks[index].completed;
    this.saveTasksToStorage();
  }

  isAdding() {
    this.modalIsOpen = !this.modalIsOpen;
  }

  resetModal() {
    this.openModal = false;
    this.modalIsOpen = true;
  }

  restoreDeletedTask(index: number) {
    const restoredTask = this.deletedTasks.splice(index, 1)[0]; 
    this.tasks.push(restoredTask); 
    this.saveTasksToStorage();
    this.saveDeletedTasksToStorage(); 
  }
}
// Jomarie O. Fajardo