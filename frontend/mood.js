const token = localStorage.getItem("token");

async function addMood(){

const mood = document.getElementById("mood").value;
const notes = document.getElementById("notes").value;

const res = await fetch("http://localhost:5000/api/mood/add",{

method:"POST",

headers:{
"Content-Type":"application/json",
"Authorization":"Bearer " + token
},

body:JSON.stringify({
mood:mood,
notes:notes
})

});

loadMoods();

}

async function loadMoods(){

const res = await fetch("http://localhost:5000/api/mood",{

headers:{
"Authorization":"Bearer " + token
}

});

const data = await res.json();

const list = document.getElementById("moodList");

list.innerHTML="";

data.forEach(m=>{

const li = document.createElement("li");

li.innerText = m.mood + " - " + m.notes;

list.appendChild(li);

});

}

loadMoods();