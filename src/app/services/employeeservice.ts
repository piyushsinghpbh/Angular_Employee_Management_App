import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { EmployeeModel, IApiResponse } from '../models/Employee';
import { ProjectModel } from '../models/Project';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {

  constructor(private http:HttpClient){
  }

  login(obj:any){
    const url: string = "/api/EmployeeManagement/login";
    return this.http.post<any>(url,obj);
  }
  
  getParentDepartments(){    
    const url: string = "/api/EmployeeManagement/GetParentDepartment";
    return this.http.get<IApiResponse>(url);
  }

  getChildDepartmentByParentId(id:number){    
    const url: string = "api/EmployeeManagement/GetChildDepartmentByParentId?deptId=";
    return this.http.get<IApiResponse>(url+ id);
  }

  createNewEmployee(obj:EmployeeModel){
    const url: string = "/api/EmployeeManagement/CreateEmployee";
    return this.http.post<EmployeeModel>(url,obj);
  }

  getAllEmployee(){
    const url: string = "/api/EmployeeManagement/GetAllEmployees";
    return this.http.get<EmployeeModel[]>(url);

  }

  deleteEmployeeById(id:number){  
     const url: string = "/api/EmployeeManagement/DeleteEmployee/";
    return this.http.delete(url+id);
  }

  updateEmployeeById(id:number,obj:EmployeeModel){  
     const url: string = "/api/EmployeeManagement/UpdateEmployee/";
     return this.http.post<EmployeeModel>(url+id,obj)
  }

  getAllProjects(){
  const url: string = "/api/EmployeeManagement/GetAllProjects";
  return this.http.get<ProjectModel[]>(url);
  }

  createNewProject(obj:ProjectModel){
    const url: string = "api/EmployeeManagement/CreateProject";
    return this.http.post<ProjectModel>(url,obj);
  }
    deleteProjectById(id:number){  
     const url: string = "/api/EmployeeManagement/DeleteProject/";
    return this.http.delete(url+id);
  }

    updateProjectById(id:number,obj:ProjectModel){  
     const url: string = "/api/EmployeeManagement/UpdateProject/";
     return this.http.put<ProjectModel>(url+id,obj)
  }

    getProjectById(id:number){  
      const url: string = "/api/EmployeeManagement/GetProject/";
      return this.http.get(url+id)
  }

}
