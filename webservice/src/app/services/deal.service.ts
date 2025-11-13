import { Injectable } from '@angular/core';
import {Observable} from "rxjs";
import {Deal} from "../common/deal";
import {HttpClient} from "@angular/common/http";

@Injectable({
  providedIn: 'root'
})
export class DealService {

  constructor(private httpClient: HttpClient) { }


}
