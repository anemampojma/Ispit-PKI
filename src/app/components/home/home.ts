import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { ToyService } from '../../services/toy.service';
import { Toy } from '../../models/toy.model';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    MatToolbarModule,
    MatFormFieldModule,
    MatInputModule,
    MatCardModule,
    MatButtonModule
  ],
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class HomeComponent implements OnInit {
  toys: Toy[] = [];
  filteredToys: Toy[] = [];
  searchTerm: string = '';

  constructor(private toyService: ToyService) {}

  ngOnInit(): void {
    this.toyService.getAll().subscribe({
      next: (data) => {
        this.toys = data;
        this.filteredToys = data;
      },
      error: (err) => console.error('Greška pri učitavanju igračaka:', err)
    });
  }

  onSearch(): void {
    const lower = this.searchTerm.toLowerCase();
    this.filteredToys = this.toys.filter(toy =>
      toy.name.toLowerCase().includes(lower) ||
      toy.description.toLowerCase().includes(lower)
    );
  }

  getImageUrl(relative: string): string {
    return 'https://toy.pequla.com' + relative;
  }
}
