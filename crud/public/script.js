const p = document.getElementsByTagName("p");
p[0].addEventListener("click",()=>{
    alert("click");
});

  // récupère l'id de l'utilisateur depuis l'URL
const pathParts = window.location.pathname.split("/");
const userId = pathParts[pathParts.length - 1];


fetch(`/api/user/${userId}`)
  .then(res => res.json())
  .then(tasks => {
    const container = document.getElementById("user-info");
    container.innerHTML = ""; // vide au début

    const taskArray = tasks[0];  // <-- récupère le premier sous-tableau contenant les tâches

taskArray.forEach(task => {
  container.innerHTML += `
    <div class="user-info" data-id="${task.id}">
      <h3>${task.title}</h3>
      <p>Description : ${task.description}</p>
      <p>Due : ${task.due_time}</p>
      <p>Status : <span class="status-${task.id}">${task.status}</span></p>

      <button class="btn-status" data-status="todo" data-id="${task.id}">To do</button>
      <button class="btn-status" data-status="in_progress" data-id="${task.id}">In progress</button>
      <button class="btn-status" data-status="done" data-id="${task.id}">Done</button>
    </div>
  `;
});


    console.log(taskArray, "Toutes les tâches du premier sous-tableau");
  })
  .catch(err => console.error(err));



const form = document.getElementById('form');
form.addEventListener('submit', function(e) {
  e.preventDefault();

  const data = Object.fromEntries(new FormData(form));
  console.log("aaa",data,"aaa");
  data.user_id = userId; // <-- ajoute l'ID aux données

  fetch(`/test/update/${userId}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  })
  .then(res => res.json())
  .then(res => console.log(res));
});



setTimeout(() => {
  const buttons = document.querySelectorAll(".btn-status");
  console.log(buttons);

  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      const taskId = btn.dataset.id;
      const newStatus = btn.dataset.status;

      console.log("Mise à jour :", taskId, newStatus);

      //updateStatus(taskId, newStatus);
      if(newStatus == "done"){
          fetch(`/test/delete/${taskId}`, {
            method: 'DELETE',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({id:taskId})
        })
        .then(res => res.json())
        .then(res => console.log(res));


      }
      if(newStatus == "todo"){
        fetch(`/test/todo/${taskId}`,{
            method: `PUT`,
            headers: {'Content-Type':`application/json`},
            body: JSON.stringify({id:taskId})
        })
        .then(res => res.json())
        .then(res => console.log(res));
      }

      if(newStatus == "in_progress"){
        fetch(`/test/progress/${taskId}`,{
            method: `PUT`,
            headers: {'Content-Type':`application/json`},
            body: JSON.stringify({id:taskId})
        })
        .then(res => res.json())
        .then(res => console.log(res));
      }

    });
  });
}, 100);
