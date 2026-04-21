import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { WorkService } from '../../services/work-service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: './home-page.html',
  styleUrl: './home-page.css',
})
export class HomePage implements OnInit {
  private workService = inject(WorkService);
  
  works = signal<Work[]>([]);

  ngOnInit(): void {
    this.workService.getAllWorks().subscribe((data) => {
      this.works.set(data);
    });
  }
}