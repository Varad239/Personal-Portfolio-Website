function showProject(type){

let text=""

if(type==="task"){
text="This project organizes daily tasks into completed and incomplete lists using Python."
}

else if(type==="calc"){
text="This calculator project performs addition, subtraction, multiplication and division using functions."
}

else if(type==="data"){
text="This project analyzes datasets using the Python Pandas library."
}

document.getElementById("projectInfo").innerHTML=text

}

document.getElementById("contactForm").addEventListener("submit",function(event){

event.preventDefault()

let name=document.getElementById("name").value

document.getElementById("formMessage").innerHTML=
"Thank you "+name+"! Your message has been received."

})