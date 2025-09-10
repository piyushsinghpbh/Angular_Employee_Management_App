import { Component, inject } from '@angular/core';
import { Employee } from '../employee/employee';
import { EmployeeService } from '../../services/employeeservice';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  employeeService = inject(EmployeeService)

  loginUser:any={
    "userName": "",
    "password": ""
  };
  router = inject(Router);


  onLogin(){
    
    this.employeeService.login(this.loginUser).subscribe((res:any)=>{
      if(res.result){
        localStorage.setItem('loggedInUser',JSON.stringify(res.data))
        this.router.navigateByUrl("/dashboard");
      } else {

        alert("wrong credential")
      }

    })

  }



}
