import { Component, inject, signal, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { WorkService } from '../../services/work-service';

@Component({
  selector: 'app-single-work-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './single-work-page.html',
  styleUrl: './single-work-page.css',
})
export class SingleWorkPage implements OnInit {
  private workService = inject(WorkService);
  private route = inject(ActivatedRoute);

  work = signal<Work | null>(null);

  ngOnInit(): void {
    const workId = Number(this.route.snapshot.paramMap.get('id'));
    
    this.workService.getWorkById(workId).subscribe((data) => {
      this.work.set(data || null);
    });
  }
}