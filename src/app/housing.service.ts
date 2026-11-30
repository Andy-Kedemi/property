import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { HousingLocation } from './housinglocation';
import { Observable, map } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class HousingService {
  private readonly url = '/db.json';

  constructor(private http: HttpClient) {}

  getAllHousingLocations(): Observable<HousingLocation[]> {
    return this.http
      .get<{ locations: HousingLocation[] }>(this.url)
      .pipe(map((data) => data.locations));
  }

  getHousingLocationById(id: number): Observable<HousingLocation | undefined> {
    return this.getAllHousingLocations().pipe(
      map((locations) => locations.find((location) => location.id === id)),
    );
  }

  submitApplication(firstName: string, lastName: string, email: string) {
    console.log(firstName, lastName, email);
  }
}
