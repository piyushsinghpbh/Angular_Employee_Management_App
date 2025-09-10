import { Component,inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { EmployeeService } from '../../services/employeeservice';
import { EmployeeModel, IApiResponse, IChildDept, IParentDept } from '../../models/Employee';

@Component({
  selector: 'app-employee',
  imports: [FormsModule],
  templateUrl: './employee.html',
  styleUrl: './employee.css'
})
export class Employee implements OnInit{

  employeeObj:any;
  employeeService = inject(EmployeeService);
  parentDeptList :IParentDept[]=[]
  childDeptList :IChildDept[]=[]
  deptid:number =0;
  employeemodel = new EmployeeModel()
  employeemodelList: EmployeeModel[] = []
  showAddNewUser:boolean=false;

  ngOnInit(): void {
    
   this.getParentDepList();
   this.getAllEmployee();
    
  }

  openAddNewUser(){
    this.showAddNewUser=true;
    this.employeemodel = new EmployeeModel()
  }
  hideAddNewUser(){
    this.showAddNewUser=false;
  }

  onUserUpdate(obj:EmployeeModel){
    this.employeemodel = obj;
    this.showAddNewUser=true;
  }
  
  getParentDepList(){

    this.employeeService.getParentDepartments().subscribe((res:IApiResponse)=>{
      if(res.result){
        this.parentDeptList = res.data;
      } else {
        alert("Error fetching parent departments")
      }
    }
  )
  }

  onDeptChange(){
    this.employeeService.getChildDepartmentByParentId(this.deptid).subscribe((res:IApiResponse)=>{
      if(res.result){
        this.childDeptList = res.data;
      } else {
        alert("Error fetching child departments")
      }
    }
  )
  }

  createNewemployee(){     
    this.employeeService.createNewEmployee(this.employeemodel).subscribe((res:EmployeeModel)=>{    
      this.getAllEmployee();
      this.employeemodel = new EmployeeModel(); 
    }, (error: any) => {
      alert("Error during create service call")

    }    
  )
 }

 getAllEmployee(){
   this.employeeService.getAllEmployee().subscribe((res:EmployeeModel[])=>{    
      this.employeemodelList= res;
    }, (error: any) => {
      alert("Error during create service call")

    }    
  )
 }

 onDelete(id:number){
  const result= confirm("Are you sure to delete the employee")
    if(result){
   this.employeeService.deleteEmployeeById(id).subscribe((res:any)=>{
    alert("Employee deleted successfully")
    this.getAllEmployee()
   }), (error: any) => {
      alert("Error during delete employee service call")
    }    
 }
}
updateEmployee(){
  const result= confirm("Are you sure to update the employee")
    if(result){
    this.employeeService.updateEmployeeById(this.employeemodel.employeeId,this.employeemodel).subscribe((res:EmployeeModel)=>{    
      this.getAllEmployee();
    }, (error: any) => {
      

    } )
  }   
}

updateField(event: KeyboardEvent): void {
    console.log(`The user pressed: ${event.key}`);
  }

}
