/*let form = document.getElementById("formid")

const validateForm = (event) => {
    event.preventDefault();
    console.log(event.target.userinput.value)


}

form.addEventListener("submit",validateForm)*/

//creating array

let form = document.getElementById("formid")
const allTasks=[]

const validateForm = (event) => {
    event.preventDefault();
    
    let display= document.getElementById("display");
    let userInput = event.target.userinput;

   // allTasks.forEach((task) => {
   //     console.log(task)
  //  });

    //difference between forEach() and map()

    allTasks.push(userInput.value);
    display.innerHTML +=
    allTasks.map((task) =>
        `<li>${task} <button>delete</button> </li>`
);
    userInput.value="";

    form.addEventListener("submit",validateForm)



}




