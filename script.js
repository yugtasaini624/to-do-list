const submitBtn = document.getElementById("taskAddBtn");
const taskInput = document.getElementById('taskNameIp');
const taskContainer = document.querySelector('.givenTask');


submitBtn.addEventListener('click', () => {
    const taskText = taskInput.value.trim();
    if (taskText === ""){
        alert("Enter the task!!");
        return;
    }

    const taskDiv = document.createElement('div');
    taskDiv.classList.add('task');

    const p = document.createElement('p');
    p.textContent = taskText;
    p.classList.add('p');

    const buttonsDiv = document.createElement('div');
    buttonsDiv.classList.add('buttons');

    const cancelBtn = document.createElement('button');
    cancelBtn.classList.add('cancelBtn');
    cancelBtn.innerHTML = '<i class="fa-solid fa-x fa-rotate-90" style="color: #e60000;"></i>';

    const completedBtn = document.createElement('button');
    completedBtn.classList.add('completedBtn');
    completedBtn.textContent = 'Completed';

    buttonsDiv.appendChild(cancelBtn);
    buttonsDiv.appendChild(completedBtn);

    taskDiv.appendChild(p);
    taskDiv.appendChild(buttonsDiv);

    taskContainer.appendChild(taskDiv);

    taskInput.value = "";

    cancelBtn.addEventListener('click', () => {
        taskDiv.remove();
    });

    completedBtn.addEventListener('click', () => {
        p.style.textDecoration = "line-through"; 
        completedBtn.disabled = true; 
    });
});