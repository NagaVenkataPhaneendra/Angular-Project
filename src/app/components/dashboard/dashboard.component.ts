import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

// Angular Material modules
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatTooltipModule } from '@angular/material/tooltip';

import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    FormsModule,

    // Material modules
    MatToolbarModule,
    MatIconModule,
    MatButtonModule,
    MatMenuModule,
    MatSlideToggleModule,
    MatTooltipModule
  ],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent {
  
  updateId!: number;
  deleteId!: number;
  viewId!: number;

  // Sidebar & theme
  isCollapsed = false;
  darkMode = false;

  // Mock user (replace with real user data)
  user = {
    name: 'Naga Phani',
    email: 'phani@example.com',
    avatarUrl: '' // empty → initials will be used
  };

  constructor(
    private authService: AuthService,
    public router: Router
  ) {}

  // 🔹 Safe initials generator to avoid Angular template errors
  getUserInitials(): string {
    if (!this.user || !this.user.name) return "";

    return this.user.name
      .split(" ")                 // split by space
      .filter(n => n.trim())      // remove empty values
      .map(n => n[0].toUpperCase()) // take first letter
      .join("");                  // return e.g. "NP"
  }

  // 🔹 Sidebar toggle
  toggleSidebar() {
    this.isCollapsed = !this.isCollapsed;
  }

  // 🔹 Dark mode toggle
  toggleDarkMode() {
    this.darkMode = !this.darkMode;

    if (this.darkMode) {
      document.body.classList.add("app-dark");
    } else {
      document.body.classList.remove("app-dark");
    }
  }

  // 🔹 Routing actions
  goToUpdate(id: number) {
    if (!id) return alert("Please enter a valid Employee ID");
    this.router.navigate(['/dashboard/update', id]);
  }

  goToDelete(id: number) {
    if (!id) return alert("Please enter a valid Employee ID");
    this.router.navigate(['/dashboard/delete', id]);
  }

  goToView(id: number) {
    if (!id) return alert("Please enter a valid Employee ID");
    this.router.navigate(['/dashboard/getbyid', id]);
  }

  // 🔹 Logout
  logout() {
    this.authService.logout();
    this.router.navigate(['/']);
  }
}
