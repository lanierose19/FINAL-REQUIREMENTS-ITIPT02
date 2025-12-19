// Jomarie O. Fajardo 
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular'; 
import { Router } from '@angular/router';

interface Task {
  name: string;
  completed: boolean;
  isEditing: boolean;
  editName: string;
}

const STORAGE_KEY = 'todoListTasks'; 
const DELETED_STORAGE_KEY = 'deletedTasks'; 

@Component({
  selector: 'app-archive',
  templateUrl: './archive.page.html',
  styleUrls: ['./archive.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule], 
})
export class ArchivePage implements OnInit {

  tasks: Task[] = [];
  deletedTasks: Task[] = []; 

  constructor(private router: Router) {} 

  ngOnInit() {
    
  }
  
  ionViewWillEnter() {
    this.loadTasksFromStorage(); 
    this.loadDeletedTasksFromStorage(); 
  }

  goToHome() { 
    this.router.navigate(['/home']);
  }

  goToArchive() {
    this.router.navigate(['/archive']);
  }

  private loadTasksFromStorage() {
    try {
      const storedTasks = localStorage.getItem(STORAGE_KEY);
      if (storedTasks) {
        this.tasks = JSON.parse(storedTasks) as Task[];
      }
    } catch (e) {
      console.error('Could not load tasks from LocalStorage.', e);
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

  restoreDeletedTask(index: number) {
    const restoredTask = this.deletedTasks.splice(index, 1)[0]; 
    this.tasks.push(restoredTask); 
    this.saveTasksToStorage(); 
    this.saveDeletedTasksToStorage(); 
  }

  permanentDeleteTask(index: number) {
    this.deletedTasks.splice(index, 1);
    this.saveDeletedTasksToStorage();
  }
}
// Jomarie O. Fajardo