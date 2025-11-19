let taskList = document.getElementById("taskList");
let form = document.getElementById("taskForm");

// Initialisation du tableau des taches localStorage
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

/* Sauvegarde les taches dans localStorage */
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

/* Charge et affiche toutes les taches au demarrage */
function loadTasks() {
    taskList.innerHTML = ''; // Vider la liste avant de charger
    tasks.forEach((task, index) => {
        createTaskElement(task, index);
    });
}

/* Crée l'element DOM d'une tache */
function createTaskElement(task, index) {
    let li = document.createElement("li");
    li.dataset.index = index; // Pour identifier la tache

    let header = document.createElement("div");
    header.className = "accordion-header";
    if (task.completed) {
        header.classList.add("completed");
    }
    header.textContent = task.title;

    let content = document.createElement("div");
    content.className = "accordion-content";

    let descP = document.createElement("p");
    descP.textContent = task.description || "Pas de description";

    let buttonContent = document.createElement("div");
    buttonContent.className = "task-buttons";

    let checkButton = document.createElement("button");
    checkButton.innerHTML = `<ion-icon name="checkmark-circle-outline" class="check"></ion-icon>`;
    checkButton.onclick = function() {
        toggleTask(index, header);
    };

    let modifyButton = document.createElement("button");
    modifyButton.innerHTML = `<ion-icon name="pencil-outline" class="modify"></ion-icon>`;
    modifyButton.onclick = function() {
        modifyTask(index, header, descP);
    };

    let deleteButton = document.createElement("button");
    deleteButton.innerHTML = `<ion-icon name="trash-outline" class="delete"></ion-icon>`;
    deleteButton.onclick = function() {
        deleteTask(index);
    };

    buttonContent.appendChild(checkButton);
    buttonContent.appendChild(modifyButton);
    buttonContent.appendChild(deleteButton);

    content.appendChild(descP);
    content.appendChild(buttonContent);

    li.appendChild(header);
    li.appendChild(content);

    taskList.appendChild(li);

    header.addEventListener("click", function() {
        content.classList.toggle("open");
    });
}

/* Ajoute une nouvelle teche */
function addTask() {
    let title = document.getElementById("taskTitle").value.trim();
    let desc = document.getElementById("taskDesc").value.trim();

    if (title === "") return;

    // Ajouter au tableau global
    let newTask = {
        title: title,
        description: desc,
        completed: false
    };
    
    tasks.push(newTask);
    
    // Créer l'element DOM
    createTaskElement(newTask, tasks.length - 1);
    
    // Sauvegarder et reinitialiser le formulaire
    saveTasks();
    form.reset();
}

/* Marquer une tache comme complete /non complete */
function toggleTask(index, header) {
    header.classList.toggle("completed");
    tasks[index].completed = !tasks[index].completed;
    saveTasks();
}

/* Modifie une tache existante */
function modifyTask(index, header, descP) {
    let newTitle = prompt("Modifier le titre:", header.textContent);
    let newDesc = prompt("Modifier la description:", descP.textContent);

    if (newTitle && newTitle.trim() !== '') {
        header.textContent = newTitle.trim();
        tasks[index].title = newTitle.trim();
    }
    if (newDesc && newDesc.trim() !== "") {
        descP.textContent = newDesc.trim();
        tasks[index].description = newDesc.trim();
    }
    
    saveTasks();
}

/* Supprime une tache */
function deleteTask(index) {
    tasks.splice(index, 1);
    saveTasks();
    loadTasks(); // Recharger pour mettre à jour les indices
}

// Ecouteurs d'evenements
form.addEventListener("submit", function(e) {
    e.preventDefault();
    addTask();
});

// Charger les taches au demarrage de la page
loadTasks();