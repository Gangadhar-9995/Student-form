function addStudent(){
    let name=document.getElementById("name").value;
    let age=document.getElementById("age").value;
    let course=document.getElementById("course").value;

    //validation
    if(name === "" || age==="" || course ===""){
        alert("Please fill all the fields");
    }
    //create  div card for result
    let card=document.createElement("div");
    //create classlist
    card.classList.add("student-card");
}