export class EmployeeModel{
  employeeId: number;
  employeeName: string;
  contactNo: string;
  emailId: string;
  deptId: number;
  password: string;
  gender: string;
  role: string;
  createdDate: Date;

  constructor(){
    this.employeeId = 0;
    this.employeeName = "";
    this.contactNo = "";
    this.emailId = "";
    this.deptId = 0;
    this.password = "";
    this.gender = "";
    this.role = "Employee";
    this.createdDate = new Date();
  }
}

export interface IParentDept{
        departmentId: number;
        departmentName: string;
        departmentLogo: string;
}

export interface IChildDept{
        childDeptId: number;
        parentDeptId: number;
        departmentName: string;
}

export interface IApiResponse{
    message: string;
    result:boolean;
    data:any
}

export class ProjectModel{

    projectId: number;
    projectName: string;
    clientName: string;
    startDate: Date;
    leadByEmpId: number;
    contactPerson: string;
    contactNo: string;
    emailId: string;

    constructor(){
        this.projectId = 0;
        this.projectName="";
        this.clientName="";
        this.startDate= new Date();
        this.leadByEmpId=6291;
        this.contactPerson="";
        this.contactNo="";
        this.emailId="";
    }

}