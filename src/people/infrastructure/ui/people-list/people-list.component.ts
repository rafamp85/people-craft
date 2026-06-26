import { Component, inject, OnInit } from '@angular/core';
import { LoadingIndicatorComponent } from '@shared/infrastructure/ui/loading-indicator/loading-indicator.component';

import { PeopleListPresenter } from './people-list.presenter';

@Component({
  selector: 'app-people-list',
  imports: [LoadingIndicatorComponent],
  templateUrl: './people-list.component.html',
  styleUrl: './people-list.component.scss',
})
export class PeopleListComponent implements OnInit {
  protected readonly presenter = inject(PeopleListPresenter);

  ngOnInit(): void {
    void this.presenter.load();
  }
}
