import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { UserService, User } from '../../services/user.service.js';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-user-list',
  templateUrl: './user-list.component.html',
  styleUrls: ['./user-list.component.scss']
})
export class UserListComponent implements OnInit {
  users: User[] = [];
  loading = false;
  searchText = '';

  constructor(
    private userService: UserService,
    private router: Router,
    private toastr: ToastrService
  ) { }

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    this.loading = true;
    this.userService.getAllUsers().subscribe({
      next: (data) => {
        this.users = data;
        this.loading = false;
      },
      error: (error) => {
        this.toastr.error('Erreur lors du chargement des utilisateurs');
        this.loading = false;
      }
    });
  }

  editUser(id: number): void {
    this.router.navigate([`/users/edit/${id}`]);
  }

  deleteUser(id: number): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer cet utilisateur?')) {
      this.userService.deleteUser(id).subscribe({
        next: () => {
          this.toastr.success('Utilisateur supprimé');
          this.loadUsers();
        },
        error: (error) => {
          this.toastr.error('Erreur lors de la suppression');
        }
      });
    }
  }

  addUser(): void {
    this.router.navigate(['/users/add']);
  }

  get filteredUsers(): User[] {
    if (!this.searchText) {
      return this.users;
    }
    return this.users.filter(u =>
      u.name.toLowerCase().includes(this.searchText.toLowerCase()) ||
      u.email.toLowerCase().includes(this.searchText.toLowerCase())
    );
  }
}