import { UserService } from './user.service';

import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet,CommonModule,FormsModule,ReactiveFormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {

constructor(private userService:UserService)
{

}


myFormReact!: FormGroup;

ngOnInit()
{
  this.myFormReact=new FormGroup(
    {
      name:new FormControl('',[Validators.required,Validators.minLength(5),Validators.maxLength(15)]),
      email:new FormControl('',[Validators.required,Validators.email])
    }
  );
}

onSubmitReact() {
  if( this.myFormReact.valid)
  {
    this.userService.addUser(this.myFormReact.value).subscribe((res)=>
    {
 console.log(res);
    })
    
  }
  else{
    console.log("form is invalid")
  }

}




}













/*
  isLoggedIn: any=true;

message='';

constructor(private messsageService:MesssageService)
{
  this.message=this.messsageService.getMessage();
}

onSubmit(f: NgForm) {
console.log(f.value)
}







*/




