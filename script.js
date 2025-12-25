let inputScreen = document.querySelector(".inputs");
let form = document.querySelector("form");
let inpBtn = document.querySelector("#addInputs");
let userNames = [];
let passWord = [];
let saveBtn = document.querySelector("#save")
let addBtn = document.querySelector("#addNew");
let savedDetails = document.querySelector("#savedDetails");
let err = document.querySelector("#err");
let passView = document.querySelector("#eye");

addBtn.disabled = true;
inpBtn.addEventListener("click", () => {
    inputScreen.style.display = "none";
    form.style.display = "grid";
});

passView.addEventListener("click",(event)=>{
    event.preventDefault();
    let valPass = document.querySelector("#Password");
    if (valPass.value === '') {
            err.style.display = "flex";
            err.innerHTML = "Enter the password";   
            return;
        }
    if(valPass.type === 'password' ){
        valPass.type = 'text';
    }else{
        valPass.type = 'password';
    }
});

let showSavedUsernames = () => {
    let slNo = document.querySelector("#slno");
    let savedUsernames = document.querySelector("#storedUsername");
    let savedpassWord = document.querySelector("#storedPassword");
    slNo.innerHTML = "";
    savedUsernames.innerHTML = "";
    savedpassWord.innerHTML = "";
    userNames.forEach((val , index) => {
        slNo.innerHTML += `<div>${index+1}.</div>`;
        savedUsernames.innerHTML += `<div>${val}</div>`;
    });
    passWord.forEach((val)=>{
        savedpassWord.innerHTML += `<div>${val}</div>`;
    });

}
saveBtn.addEventListener("click", (event) => {
    let valUser = document.querySelector("#username").value;
    let valPass = document.querySelector("#Password").value;
    event.preventDefault(); // stops the page refresh
    // your save logic here
    err.style.display = "none";
    err.innerHTML = "";
    if (valUser != '' && valPass != '') {
        err.style.display = "none";
        userNames.push(valUser);
        passWord.push(valPass);
        saveBtn.disabled = true;
        addBtn.disabled = false;
        savedDetails.style.opacity = 1;
        showSavedUsernames();
    } else {
        err.style.display = "flex";
        if (valUser === '') {
            err.innerHTML = "Enter the username";
        } else if (valPass === '') {
            err.innerHTML = "Enter the password";
            form.reset();
        }
    }
});

addBtn.addEventListener("click",(event)=>{
    event.preventDefault();
    saveBtn.disabled = false;
    addBtn.disabled = true;
    form.reset();
});

