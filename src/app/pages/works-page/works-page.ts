import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { WorkService } from '../../services/work-service';

@Component({
  selector: 'app-works-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './works-page.html',
  styleUrl: './works-page.css',
})
export class WorksPage implements OnInit {
  private workService = inject(WorkService);
  
  works = signal<Work[]>([]);

  ngOnInit(): void {
    this.workService.getAllWorks().subscribe((data) => {
      this.works.set(data);
    });
  }
}