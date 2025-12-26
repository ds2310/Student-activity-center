let myActivities = JSON.parse(localStorage.getItem("myActivities") || "[]");

function register(activity){
    if(!myActivities.includes(activity)){
        myActivities.push(activity);
        localStorage.setItem("myActivities", JSON.stringify(myActivities));
        alert("Registered for " + activity);
        displayActivities();
    } else {
        alert("Already registered!");
    }
}

function displayActivities(){
    let list = document.getElementById("myActivities");
    list.innerHTML = "";
    myActivities.forEach(act => {
        let li = document.createElement("li");
        li.textContent = act;
        list.appendChild(li);
    });
}

// Display on load
displayActivities();