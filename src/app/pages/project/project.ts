import { Component, inject, OnInit } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { EmployeeService } from '../../services/employeeservice';
import { EmployeeModel } from '../../models/Employee';
import { Observable } from 'rxjs';
import { AsyncPipe } from '@angular/common';
import { ProjectModel } from '../../models/Project';

@Component({
  selector: 'app-project',
  imports: [FormsModule],
  templateUrl: './project.html',
  styleUrl: './project.css'
})
export class Project{

  showProjectList:boolean=true;
  employeeService = inject(EmployeeService);
  projectModel = new ProjectModel()
  projectModelList: ProjectModel[] = []
  employeemodelList: EmployeeModel[] = []
  

  constructor(){
   this.getAllProject();
   this.getAllEmployee(); 
  }


getAllEmployee(){
   this.employeeService.getAllEmployee().subscribe((res:EmployeeModel[])=>{    
      this.employeemodelList= res;
    }, (error: any) => {
      alert("Error during create service call")

    }    
  )
 }

  openAddNewProject(){
    this.showProjectList=false;
    this.projectModel = new ProjectModel()
  }

  closeAddNewProject(){
    this.showProjectList=true;
  }


  onProjectUpdate(id:number){
  
    this.getProjectById(id);
  
     this.showProjectList=false;
  }

   getAllProject(){
     this.employeeService.getAllProjects().subscribe((res:ProjectModel[])=>{    
        this.projectModelList= res;
      }, (error: any) => {
        alert("Error during create service call")
  
      }    
    )
   }

 addNewProject(){ 
  this.employeeService.createNewProject(this.projectModel).subscribe((res:ProjectModel)=>{    
    this.getAllProject();
    this.projectModel = new ProjectModel(); 
    this.showProjectList= true;
  }, (error: any) => {
    alert("Error during create service call")
  })    
}

 onDelete(id:number){
  const result= confirm("Are you sure to delete the employee")
  if(result){
    this.employeeService.deleteProjectById(id).subscribe((res:any)=>{
      alert("Project deleted successfully")
      this.getAllProject();
    }, (error: any) => {
      alert("Error during delete employee service call")
    })    
  }
}

updateProject(){ 

  this.employeeService.updateProjectById(this.projectModel.projectId,this.projectModel).subscribe((res:any)=>{    
    this.getAllProject();
    this.projectModel = new ProjectModel(); 
    this.showProjectList= true;
  }, (error: any) => {
    alert("Error during create service call")
  })    
}

getProjectById(id:number){
  this.employeeService.getProjectById(id).subscribe((res:any)=>{
    debugger;
    this.projectModel= res;
    this.showProjectList= false;
  })
}
}
