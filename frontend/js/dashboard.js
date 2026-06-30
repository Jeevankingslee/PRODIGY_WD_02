let editingEmployeeId=null;
let isEditing=false;
const token = localStorage.getItem("token");
let employees=[];
if(!token){
    window.location="login.html";
}

loadEmployees();

async function loadEmployees(){

    const response = await fetch("http://localhost:5000/api/employees",{

        headers:{
    "Content-Type":"application/json",
    Authorization: `Bearer ${token}`
}
    });

    employees = await response.json();

    const div=document.getElementById("employees");

    div.innerHTML="";

    employees.forEach(employee=>{

        div.innerHTML+=`

        <div class="employee">

<h3>Name: ${employee.name}</h3>

<p>Email: ${employee.email}</p>

<p>Department: ${employee.department}</p>

<p>Salary: Rs. ${employee.salary}</p>
            <button class="edit-btn" onclick="editEmployee('${employee._id}')">
                Edit
            </button>

            <button class="delete-btn" onclick="deleteEmployee('${employee._id}')">
                Delete
            </button>
        </div>

        `;

    });

}
function editEmployee(id){
    editingEmployeeId=id;
    isEditing=true;
    const employee=employees.find(emp=>emp._id==id);
    document.getElementById("name").value=employee.name;
    document.getElementById("email").value=employee.email;
    document.getElementById("department").value=employee.department;
    document.getElementById("salary").value=employee.salary;
    document.getElementById("addBtn").innerText="Update Employee";
}

async function addEmployee(){

    const name=document.getElementById("name").value;

    const email=document.getElementById("email").value;

    const department=document.getElementById("department").value;

    const salary=document.getElementById("salary").value;
    const url=isEditing?`http://localhost:5000/api/employees/${editingEmployeeId}`:"http://localhost:5000/api/employees"
    const method=isEditing?"PUT":"POST";
    await fetch(url,{

        method:method,

headers:{
    "Content-Type":"application/json",
    Authorization: `Bearer ${token}`
},

        body:JSON.stringify({
            name,
            email,
            department,
            salary
        })

    });
    editingEmployeeId=null;
    isEditing=false;
    loadEmployees();
    document.getElementById("addBtn").innerText="Add Employee";
    document.getElementById("name").value="";
    document.getElementById("email").value="";
    document.getElementById("department").value="";
    document.getElementById("salary").value="";
}

async function deleteEmployee(id){

    await fetch(`http://localhost:5000/api/employees/${id}`,{

        method:"DELETE",

headers:{
    Authorization: `Bearer ${token}`
}

    });

    loadEmployees();

}

function logout(){

    localStorage.removeItem("token");

    window.location="login.html";

}