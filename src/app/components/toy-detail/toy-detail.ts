import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ToyService } from '../../services/toy.service';
import { Toy } from '../../models/toy.model';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-toy-detail',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule],
  templateUrl: './toy-detail.html',
  styleUrls: ['./toy-detail.css']
})
export class ToyDetailComponent implements OnInit {   // ✅ mora se zvati ovako
  toy?: Toy;

  constructor(private route: ActivatedRoute, private toyService: ToyService) {}

  ngOnInit(): void {
    const permalink = this.route.snapshot.paramMap.get('id');
    if (permalink) {
      this.toyService.getByPermalink(permalink).subscribe({

        next: (data) => (this.toy = data),
        error: (err) => console.error('Greška pri učitavanju igračke:', err)
      });
    }
  }

  getImageUrl(relative: string): string {
    return 'https://toy.pequla.com' + relative;
  }
}
