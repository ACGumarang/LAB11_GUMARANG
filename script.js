const WEB_APP_URL = "https://script.google.com/macros/s/AKfycbxv43ZpYAjUtcyidpMktwBb5LCaaCvVWB5zIqreHlkKsh1h7lHJeGZfB57GCCXJss7zbA/exec";

const form = document.getElementById("studentForm");

form.addEventListener("submit", saveStudent);

loadStudents();

function saveStudent(e){

    e.preventDefault();

    const id = document.getElementById("studentId").value;

    const name = document.getElementById("name").value.trim();

    const course = document.getElementById("course").value.trim();

    if(name==="" || course===""){
        alert("Please complete all fields.");
        return;
    }

    const action = id ? "update" : "create";

    fetch(WEB_APP_URL,{
        method:"POST",
        body:JSON.stringify({
            action,
            id,
            name,
            course
        })
    })
    .then(res=>res.json())
    .then(data=>{

        alert(data.message);

        clearForm();

        loadStudents();

    });

}

function loadStudents(){

    fetch(WEB_APP_URL+"?action=read")

    .then(res=>res.json())

    .then(data=>{

        const table=document.getElementById("studentTable");

        table.innerHTML="";

        data.forEach(student=>{

// Inside your loadStudents function:
        table.innerHTML += `
        <tr>
            <td>${student.id}</td>
            <td>${student.name}</td>
            <td>${student.course}</td>
            <td>
                <div style="display: flex; gap: 10px;">
                    <button class="edit-btn" onclick="editStudent('${student.id}','${student.name}','${student.course}')">Edit</button>
                    <button class="delete-btn" onclick="deleteStudent('${student.id}')">Delete</button>
                </div>
            </td>
        </tr>`;

        });
        updateStudentCount();

    });

}

function updateStudentCount() {
    // Get the table body
    const tableBody = document.getElementById('studentTable');
    // Count the number of rows (each student is one <tr>)
    const count = tableBody.getElementsByTagName('tr').length;
    // Update the stat-number div
    document.getElementById('totalCount').innerText = count;
}

function editStudent(id,name,course){

    document.getElementById("studentId").value=id;

    document.getElementById("name").value=name;

    document.getElementById("course").value=course;

}



function deleteStudent(id){

    if(!confirm("Delete this student?")) return;

    fetch(WEB_APP_URL,{
        method:"POST",
        body:JSON.stringify({
            action:"delete",
            id:id
        })
    })
    .then(res=>res.json())
    .then(data=>{

        alert(data.message);

        loadStudents();

    });

}

function clearForm(){

    form.reset();

    document.getElementById("studentId").value="";

}