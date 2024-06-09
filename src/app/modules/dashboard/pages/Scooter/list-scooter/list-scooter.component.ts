import {Component, EventEmitter, OnInit, Output} from '@angular/core';
import {Router} from "@angular/router";
import {ScooterDto} from "../../../../../servicesScoot/models/scooter-dto";
import {ScooterControllerService} from "../../../../../servicesScoot/services/scooter-controller.service";

@Component({
  selector: 'app-list-scooter',
  templateUrl: './list-scooter.component.html',
  styleUrls: ['./list-scooter.component.scss']
})
export class ListScooterComponent implements OnInit{
  scooterResponse: Array<ScooterDto> = [];
  constructor(
    private scooterService: ScooterControllerService,
    private router: Router,
    //private tokenService: TokenService
  ) {
  }

  ngOnInit(): void {
    this.findAllScooter();
  }

  private findAllScooter() {
    this.scooterService.getAllScooters().subscribe({
      next:(scooters)=>{
        this.scooterResponse = scooters;
      },
      error: (err) => {
        console.error('Error fetching scooter:', err);
      }
    });
  }


  updateScooter(scooterId: number | undefined) {
    this.router.navigate(['update-scooter', scooterId])
  }
  @Output() supressionResult = new EventEmitter();
  deleteScooter(scooterId: number | undefined) {
    if (scooterId === undefined) {
      console.error('Scooter ID is undefined');
      return;
    }
    this.scooterService.deleteScooter({'scooterID': scooterId}).subscribe({
      next: (response) => {
        this.scooterResponse = this.scooterResponse.filter(scooter => scooter.scooterId !== scooterId);
        this.supressionResult.emit(true);
      },
      error: (err) => {
        console.error('Error deleting manager:', err);
        this.supressionResult.emit(false);
      }
    });
  }
}
