import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent {
  updateId!: number;
  deleteId!: number;
  viewId!: number;

  constructor(private authService: AuthService, private router: Router) {}

  goToUpdate(id: number) {
    if (id) {
      this.router.navigate(['/dashboard/update', id]);
    } else {
      alert('Please enter a valid Employee ID');
    }
  }

  goToDelete(id: number) {
    if (id) {
      this.router.navigate(['/dashboard/delete', id]);
    } else {
      alert('Please enter a valid Employee ID');
    }
  }


  goToView(id: number) {
  if (id) {
    this.router.navigate(['/dashboard/getbyid', id]);
  } else {
    alert('Please enter a valid Employee ID');
  }
}

  logout() {
    this.authService.logout();
    this.router.navigate(['/']);
  }
}
