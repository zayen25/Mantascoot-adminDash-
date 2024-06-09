import {Component, OnInit} from '@angular/core';
import {Router} from "@angular/router";
import {RideDto} from "../../../../../servicesScoot/models/ride-dto";
import {RideControllerService} from "../../../../../servicesScoot/services/ride-controller.service";

@Component({
  selector: 'app-list-circuits',
  templateUrl: './list-circuits.component.html',
  styleUrls: ['./list-circuits.component.scss']
})
export class ListCircuitsComponent implements OnInit{
  rideResponse: Array<RideDto> = [];
  constructor(
    private rideService: RideControllerService,
    private router: Router,
  ) {
  }

  ngOnInit(): void {
    this.findAllRides();
  }

  private findAllRides() {
    this.rideService.getAllRides1().subscribe({
      next:(rides)=>{
        this.rideResponse = rides;
      },
      error: (err) => {
        console.error('Error fetching ride:', err);
      }
    });
  }

}
