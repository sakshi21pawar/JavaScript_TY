
class Student {
  constructor(name, roll, className) {
    this.name = name;
    this.roll = roll;
    this.className = className;
  }


  displayDetails() {
    document.getElementById("displayName").innerText = this.name;
    document.getElementById("displayRoll").innerText = this.roll;
    document.getElementById("displayClass").innerText = this.className;
  }
}


function submitDetails() {
  let name = document.getElementById("name").value;
  let roll = document.getElementById("roll").value;
  let className = document.getElementById("class").value;

  
  let student = new Student(name, roll, className);


  student.displayDetails();
}
