let users = JSON.parse(localStorage.getItem("users") || "[]");

function displayStudents(){
    let list = document.getElementById("studentList");
    list.innerHTML = "";
    users.filter(u => u.role === "student").forEach(stu => {
        let li = document.createElement("li");
        li.textContent = stu.fname + " " + stu.lname + " (" + stu.email + ")";
        list.appendChild(li);
    });
    //if (localStorage.getItem("role") !== "admin") {
      //  alert("Access denied!");
       // window.location.href = "index.html";
   // }
const activityForm = document.getElementById('activityForm');
const activityList = document.getElementById('activityList');

// Store activities in an array (temporary)
let activities = [];

activityForm.addEventListener('submit', function(e) {
  e.preventDefault();

  // Get input values
  const name = document.getElementById('activityName').value;
  const date = document.getElementById('activityDate').value;
  const time = document.getElementById('activityTime').value;
  const description = document.getElementById('activityDescription').value;

  // Create activity object
  const activity = { name, date, time, description };
  activities.push(activity);

  // Display updated activity list
  displayActivities();

  // Reset form
  activityForm.reset();
});

function displayActivities() {
  activityList.innerHTML = ''; // Clear previous list
  activities.forEach((activity, index) => {
    const li = document.createElement('li');
    li.textContent = `${activity.name} - ${activity.date} ${activity.time}: ${activity.description}`;
    activityList.appendChild(li);
  });
}


}
displayStudents();