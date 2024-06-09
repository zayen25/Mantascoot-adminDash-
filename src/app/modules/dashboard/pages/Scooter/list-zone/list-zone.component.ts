import { Component } from '@angular/core';
import {MapGeocoder, MapGeocoderResponse} from "@angular/google-maps";

@Component({
  selector: 'app-list-zone',
  templateUrl: './list-zone.component.html',
  styleUrls: ['./list-zone.component.scss']
})
export class ListZoneComponent {
  center: google.maps.LatLngLiteral = { lat: 35.7643, lng: 10.8113 }; // Coordonnées de Sahline, Monastir, Tunisie
  zoom = 12;

  constructor(private geocoder: MapGeocoder) {}

  ngOnInit() {
    // Exemple de géocodage d'une adresse
    this.geocodeAddress('Sahline, Monastir, Tunisie');
  }

  geocodeAddress(address: string) {
    this.geocoder.geocode({ address })
      .subscribe((response: MapGeocoderResponse) => {
        if (response.results.length > 0) {
          this.center = {
            lat: response.results[0].geometry.location.lat(),
            lng: response.results[0].geometry.location.lng()
          };
        }
      });
  }

}
