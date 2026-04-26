const input = document.querySelector(".input");
const btn = document.querySelector(".btn");
const task_container = document.querySelector(".task_container");

let addTask = () => {
  if (input.value === "") {
    alert("Enter Task First");
  } else {
    const li = document.createElement("li");
    li.innerText = input.value;

    task_container.appendChild(li);
    const p = document.createElement("p");
    li.appendChild(p);
    p.innerText = "";
    const span = document.createElement("span");
    li.appendChild(span);
    span.innerHTML = "\u00d7";
  }
  input.value = "";
};
btn.addEventListener("click", () => {
  addTask();
  saveData();
});
input.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    addTask();
    saveData();
  }
});
task_container.addEventListener("click", (e) => {
  if (e.target.localName == "li") {
    e.target.classList.toggle("checked");
  } else if (e.target.localName == "span") {
    e.target.parentElement.remove();
    saveData();
  }
});
let saveData = () => {
  localStorage.setItem("data", task_container.innerHTML);
};
let showTask = () => {
  task_container.innerHTML = localStorage.getItem("data");
};
showTask();
