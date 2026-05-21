let taskList =
    document.getElementById("taskList");

let input =
    document.getElementById("taskInput");

let selectedTask = null;

let dragged = null;



window.onload = function(){

    loadTasks();


    if(
        localStorage.getItem("theme")
        === "dark"
    ){

        document.body.classList.add(
            "dark"
        );

    }

};



// ENTER KEY

input.addEventListener(
    "keydown",
    function(event){

        if(event.key==="Enter"){

            addTask();

        }

    }
);



// SHORTCUTS

document.addEventListener(
    "keydown",
    function(event){


        // Ctrl + D
        if(
            event.ctrlKey &&
            event.key==="d"
        ){

            event.preventDefault();

            toggleDarkMode();

        }



        // Ctrl + F
        if(
            event.ctrlKey &&
            event.key==="f"
        ){

            event.preventDefault();

            document
                .getElementById(
                    "searchInput"
                )
                .focus();

        }



        // ESC
        if(event.key==="Escape"){

            input.value="";

        }



        // Ctrl + Delete
        if(
            event.ctrlKey &&
            event.key==="Delete"
        ){

            if(selectedTask){

                selectedTask.remove();

                saveTasks();

                updateCounter();

            }

        }

    }
);



// ADD TASK

function addTask(){

    let text =
        input.value.trim();


    if(text==="") return;


    createTask(text,false);

    saveTasks();

    updateCounter();

    input.value="";

}



// CREATE TASK

function createTask(
    text,
    completed
){

    let li =
        document.createElement("li");


    li.innerText=text;

    li.draggable=true;



    if(completed){

        li.classList.add(
            "completed"
        );

    }



    // COMPLETE
    li.onclick=function(){

        selectedTask=li;

        li.classList.toggle(
            "completed"
        );

        saveTasks();

    };



    // EDIT
    li.oncontextmenu=function(e){

        e.preventDefault();

        let newText=
            prompt(
                "Edit task:",
                li.innerText
            );


        if(newText){

            li.innerText=newText;

            saveTasks();

        }

    };



    // DELETE
    li.ondblclick=function(){

        li.remove();

        saveTasks();

        updateCounter();

    };



    // DRAG
    li.addEventListener(
        "dragstart",
        dragStart
    );



    li.addEventListener(
        "dragover",
        dragOver
    );



    li.addEventListener(
        "drop",
        dropTask
    );



    taskList.appendChild(li);

}



// SAVE

function saveTasks(){

    let tasks=[];


    document
        .querySelectorAll("li")
        .forEach(function(task){

            tasks.push({

                text:
                    task.innerText,

                completed:
                    task.classList.contains(
                        "completed"
                    )

            });

        });



    localStorage.setItem(

        "tasks",

        JSON.stringify(tasks)

    );

}



// LOAD

function loadTasks(){

    let tasks=

        JSON.parse(

            localStorage.getItem(
                "tasks"
            )

        ) || [];



    tasks.forEach(function(task){

        createTask(

            task.text,

            task.completed

        );

    });



    updateCounter();

}



// COUNTER

function updateCounter(){

    let total=

        document
            .querySelectorAll("li")
            .length;



    document
        .getElementById(
            "counter"
        ).innerText=

        "Total Tasks: "
        + total;

}



// FILTER

function filterTasks(type){

    document
        .querySelectorAll("li")
        .forEach(function(task){

            if(type==="all"){

                task.style.display="block";

            }

            else if(
                type==="completed"
            ){

                task.style.display=

                    task.classList.contains(
                        "completed"
                    )

                    ?

                    "block"

                    :

                    "none";

            }

            else{

                task.style.display=

                    task.classList.contains(
                        "completed"
                    )

                    ?

                    "none"

                    :

                    "block";

            }

        });

}



// SEARCH

function searchTask(){

    let value=

        document
            .getElementById(
                "searchInput"
            )
            .value
            .toLowerCase();



    document
        .querySelectorAll("li")
        .forEach(function(task){

            task.style.display=

                task.innerText
                    .toLowerCase()
                    .includes(value)

                ?

                "block"

                :

                "none";

        });

}



// DARK MODE

function toggleDarkMode(){

    document.body
        .classList.toggle("dark");



    if(
        document.body.classList.contains(
            "dark"
        )
    ){

        localStorage.setItem(
            "theme",
            "dark"
        );

    }
    else{

        localStorage.setItem(
            "theme",
            "light"
        );

    }

}



// DRAG

function dragStart(){

    dragged=this;

}



function dragOver(event){

    event.preventDefault();

}



function dropTask(){

    taskList.insertBefore(

        dragged,

        this

    );

    saveTasks();

}



// DYNAMIC CURSOR BACKGROUND

document.addEventListener(
    "mousemove",
    function(event){

        let x=event.clientX;

        let y=event.clientY;


        document.querySelector(
            ".bg-animation"
        ).style.background =

        `radial-gradient(
            circle at ${x}px ${y}px,
            rgba(255,255,255,0.35),
            transparent 5%
        )`;

    }
);