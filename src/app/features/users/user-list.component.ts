import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { FormsModule } from '@angular/forms';
import { UserService, UserProfile, UserBehaviorProfile } from '@core/services/user.service';

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule],
  template: `
    <div class="container mx-auto px-4 py-8">
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-8">
        <div class="lg:col-span-2">
          <h1 class="text-3xl font-bold text-gray-800 mb-2">👥 User Management</h1>
          <p class="text-gray-600">Manage system users and view behavior profiles</p>
        </div>
        <div class="flex gap-2 flex-col sm:flex-row">
          <button 
            (click)="openCreateModal()"
            class="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg"
          >
            ➕ Add User
          </button>
          <button 
            (click)="generateProfiles()"
            [disabled]="generatingProfiles"
            class="bg-blue-500 hover:bg-blue-600 disabled:bg-gray-400 text-white px-4 py-2 rounded-lg"
          >
            {{ generatingProfiles ? '⏳ Generating...' : '🔄 Generate Profiles' }}
          </button>
        </div>
      </div>

      <!-- Tabs -->
      <div class="mb-4 flex gap-2 border-b">
        <button 
          (click)="activeTab = 'users'"
          [class.border-b-2]="activeTab === 'users'"
          class="px-4 py-2 font-semibold"
          [class.text-blue-600]="activeTab === 'users'"
          [class.text-gray-600]="activeTab !== 'users'"
        >
          📋 All Users
        </button>
        <button 
          (click)="activeTab = 'profiles'"
          [class.border-b-2]="activeTab === 'profiles'"
          class="px-4 py-2 font-semibold"
          [class.text-blue-600]="activeTab === 'profiles'"
          [class.text-gray-600]="activeTab !== 'profiles'"
        >
          📊 Behavior Profiles
        </button>
      </div>

      <!-- Users Tab -->
      <div *ngIf="activeTab === 'users'">
        <p *ngIf="loading" class="text-center text-gray-600">⏳ Loading users...</p>

        <div *ngIf="!loading && users.length === 0" class="text-center py-8">
          <p class="text-gray-600">📭 No users found</p>
        </div>

        <div *ngIf="!loading && users.length > 0" class="overflow-x-auto bg-white rounded-lg shadow">
          <table class="w-full">
            <thead class="bg-gray-100">
              <tr>
                <th class="px-6 py-3 text-left text-sm font-semibold text-gray-900">ID</th>
                <th class="px-6 py-3 text-left text-sm font-semibold text-gray-900">Name</th>
                <th class="px-6 py-3 text-left text-sm font-semibold text-gray-900">Email</th>
                <th class="px-6 py-3 text-left text-sm font-semibold text-gray-900">Age</th>
                <th class="px-6 py-3 text-center text-sm font-semibold text-gray-900">Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let user of users" class="border-t hover:bg-gray-50">
                <td class="px-6 py-3 text-sm text-gray-900">{{ user.id }}</td>
                <td class="px-6 py-3 text-sm text-gray-900">{{ user.name }}</td>
                <td class="px-6 py-3 text-sm text-gray-900">{{ user.email }}</td>
                <td class="px-6 py-3 text-sm text-gray-900">{{ user.age }}</td>
                <td class="px-6 py-3 text-center space-x-2">
                  <button 
                    (click)="editUser(user)"
                    class="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded text-sm"
                  >
                    ✏️  Edit
                  </button>
                  <button 
                    (click)="deleteUser(user.id)"
                    class="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-sm"
                  >
                    🗑️  Delete
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Profiles Tab -->
      <div *ngIf="activeTab === 'profiles'">
        <p *ngIf="loadingProfiles" class="text-center text-gray-600">⏳ Loading profiles...</p>

        <div *ngIf="!loadingProfiles && profiles.length === 0" class="text-center py-8">
          <p class="text-gray-600">📭 No behavior profiles found. Generate them first.</p>
        </div>

        <div *ngIf="!loadingProfiles && profiles.length > 0" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div *ngFor="let profile of profiles" class="bg-white p-4 rounded-lg shadow">
            <h3 class="font-semibold text-gray-900">User #{{ profile.userId }}</h3>
            <p class="text-sm text-gray-600 mt-2">
              <strong>Profile Type:</strong> {{ profile.behaviorType }}
            </p>
            <p class="text-sm text-gray-600 mt-1">
              <strong>Description:</strong> {{ profile.description }}
            </p>
          </div>
        </div>
      </div>

      <!-- Modal for creating/editing -->
      <div *ngIf="showModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
        <div class="bg-white rounded-lg p-8 w-full max-w-md">
          <h2 class="text-2xl font-bold mb-4">{{ editingUser ? '✏️  Edit User' : '➕ Add User' }}</h2>
          
          <form [formGroup]="userForm" (ngSubmit)="saveUser()" class="space-y-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Name</label>
              <input 
                type="text" 
                formControlName="name"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <input 
                type="email" 
                formControlName="email"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Age</label>
              <input 
                type="number" 
                formControlName="age"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Password{{ editingUser ? ' (leave blank to keep)' : '' }}</label>
              <input 
                type="password" 
                formControlName="password"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>

            <div class="flex gap-2 justify-end">
              <button 
                type="button"
                (click)="closeModal()"
                class="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                Cancel
              </button>
              <button 
                type="submit"
                [disabled]="userForm.invalid"
                class="px-4 py-2 bg-green-500 hover:bg-green-600 disabled:bg-gray-400 text-white rounded-lg"
              >
                Save
              </button>
            </div>
          </form>
        </div>
      </div>

      <p *ngIf="error" class="mt-4 text-red-500 bg-red-50 p-3 rounded">{{ error }}</p>
    </div>
  `,
  styles: []
})
export class UserListComponent implements OnInit {
  users: UserProfile[] = [];
  profiles: UserBehaviorProfile[] = [];
  loading = false;
  loadingProfiles = false;
  generatingProfiles = false;
  error = '';
  showModal = false;
  editingUser: UserProfile | null = null;
  userForm!: FormGroup;
  activeTab = 'users';

  constructor(
    private userService: UserService,
    private fb: FormBuilder
  ) {
    this.initForm();
  }

  ngOnInit() {
    this.loadUsers();
    this.loadProfiles();
  }

  initForm() {
    this.userForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      age: ['', [Validators.required, Validators.min(1)]],
      password: ['']
    });
  }

  loadUsers() {
    this.loading = true;
    this.error = '';
    this.userService.getAllUsers().subscribe({
      next: (data) => {
        this.users = data;
        this.loading = false;
      },
      error: (err) => {
        this.loading = false;
        this.error = 'Failed to load users';
        console.error(err);
      }
    });
  }

  loadProfiles() {
    this.loadingProfiles = true;
    this.userService.getUserBehaviorProfiles().subscribe({
      next: (data) => {
        this.profiles = data;
        this.loadingProfiles = false;
      },
      error: (err) => {
        this.loadingProfiles = false;
        // Profiles might not exist yet, which is fine
        console.error('Failed to load profiles');
      }
    });
  }

  generateProfiles() {
    this.generatingProfiles = true;
    this.userService.generateUserProfiles().subscribe({
      next: () => {
        this.generatingProfiles = false;
        this.error = '';
        alert('✅ Profiles generated successfully!');
        this.loadProfiles();
      },
      error: (err) => {
        this.generatingProfiles = false;
        this.error = 'Failed to generate profiles';
        console.error(err);
      }
    });
  }

  openCreateModal() {
    this.editingUser = null;
    this.userForm.reset();
    this.showModal = true;
  }

  editUser(user: UserProfile) {
    this.editingUser = user;
    this.userForm.patchValue({
      name: user.name,
      email: user.email,
      age: user.age,
      password: ''
    });
    this.showModal = true;
  }

  closeModal() {
    this.showModal = false;
    this.editingUser = null;
    this.userForm.reset();
  }

  saveUser() {
    if (this.userForm.invalid) return;

    const formValue = this.userForm.value;
    
    if (this.editingUser) {
      this.userService.updateUser(this.editingUser.id, formValue).subscribe({
        next: () => {
          this.loadUsers();
          this.closeModal();
        },
        error: (err) => {
          this.error = 'Failed to update user';
          console.error(err);
        }
      });
    } else {
      this.userService.createUser(formValue).subscribe({
        next: () => {
          this.loadUsers();
          this.closeModal();
        },
        error: (err) => {
          this.error = 'Failed to create user';
          console.error(err);
        }
      });
    }
  }

  deleteUser(id: number) {
    if (confirm('Are you sure you want to delete this user?')) {
      this.userService.deleteUser(id).subscribe({
        next: () => {
          this.loadUsers();
        },
        error: (err) => {
          this.error = 'Failed to delete user';
          console.error(err);
        }
      });
    }
  }
}
