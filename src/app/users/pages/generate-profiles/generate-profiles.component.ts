import { Component } from '@angular/core';
import { UserService } from '../../services/user.service.js';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-generate-profiles',
  templateUrl: './generate-profiles.component.html',
  styleUrls: ['./generate-profiles.component.scss']
})
export class GenerateProfilesComponent {
  loading = false;
  generatedCount = 0;
  profileGenerated = false;

  constructor(
    private userService: UserService,
    private toastr: ToastrService
  ) { }

  generateProfiles(): void {
    if (!confirm('Êtes-vous sûr de vouloir générer les profils utilisateur? Cette opération peut prendre du temps.')) {
      return;
    }

    this.loading = true;
    this.userService.generateProfiles().subscribe({
      next: (response) => {
        this.generatedCount = response.generatedCount || 0;
        this.profileGenerated = true;
        this.loading = false;
        this.toastr.success(response.message || 'Profils générés avec succès');
      },
      error: (error) => {
        this.toastr.error('Erreur lors de la génération des profils');
        this.loading = false;
      }
    });
  }
}