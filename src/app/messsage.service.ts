import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class MesssageService {

  constructor() { }
  getMessage():string
  {
    return "hello i am service";
  }
}
