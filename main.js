function createName(){
    let name = prompt("Enter Name");
    if(name){
        let li = document.createElement("li");
        li.innerHTML =` <span>${name}</span>

        <button onClick="updateName(this)">Update</button>
        <button onClick="deleteName(this)">Delete</button>`;

        document.getElementById("list").appendChild(li);
    }
}

function updateName(btn){
    let span = btn.parentElement.querySelector("span");

    let newName = prompt("Update Name",span.innerText);
    if(newName){
        span.innerText = newName;
    }
}

function deleteName(btn){
btn.parentElement.remove();
}