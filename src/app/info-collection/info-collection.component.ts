import { Component, OnInit } from '@angular/core';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-info-collection',
  standalone: true,
  imports: [RouterLink, CommonModule, FormsModule],
  templateUrl: './info-collection.html',
  styleUrl: './info-collection.css',
})
export class InfoCollectionComponent implements OnInit {
  currentStep = 1;
  totalSteps = 4;
  
  eventData = {
    eventType: '',
    date: '',
    location: '',
    guests: '',
    budget: '',
    theme: ''
  };

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      if (params['eventType']) this.eventData.eventType = params['eventType'];
      if (params['date']) this.eventData.date = params['date'];
      if (params['location']) this.eventData.location = params['location'];
      if (params['guests']) this.eventData.guests = params['guests'];
      if (params['budget']) this.eventData.budget = params['budget'];
      
      // If data is provided, jump to step 2 to review or step 1 to confirm type
    });
  }

  nextStep() {
    if (this.currentStep < this.totalSteps) {
      this.currentStep++;
    }
  }

  prevStep() {
    if (this.currentStep > 1) {
      this.currentStep--;
    }
  }

  setEventType(type: string) {
    this.eventData.eventType = type;
  }
}
