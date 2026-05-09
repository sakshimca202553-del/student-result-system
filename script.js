function calculateResult(){

    let name = document.getElementById("name").value;
    let marks = document.getElementById("marks").value;

    let result = "";

    if(marks >= 35){
        result = name + " is PASS";
    }
    else{
        result = name + " is FAIL";
    }

    document.getElementById("result").innerHTML = result;
}