// TODO: Create a global variable called globalCount
let globalCount = 0;

// TODO: Create a function that demonstrates local scope
function localScopeExample() {
  let localCount = 5;
  console.log("Inside localScopeExample:");
  console.log("Local count:", localCount);
  console.log("Global count (accessible):", globalCount);
}

// TODO: Create a function that tries to modify both variables
function modifyCounts() {
  let localCount = 10; 
  globalCount += 1; 
  console.log("Inside modifyCounts:");
  console.log("Local count (new):", localCount);
  console.log("Global count (modified):", globalCount);
}

// TODO: Create a Student constructor function
function Student(name, age, grade) {
  this.name = name;
  this.age = age;
  this.grade = grade;
  this.introduce = function() {
    console.log(`Hi, I'm ${this.name}, I'm ${this.age} years old and in grade ${this.grade}.`);
  };
}

// TODO: Create several student instances
let student1 = new Student("Ebrahim", 21, "A");
let student2 = new Student("Aisha", 22, "B");
let student3 = new Student("Toufeeq", 20, "A+");

// TODO: Create an object literal with nested properties
let classroom = {
  name: "JavaScript 101",
  teacher: {
    name: "Mr. Khan",
    subject: "Programming",
    experience: 5
  },
  students: [student1, student2, student3],
  schedule: {
    day: "Monday",
    time: "10:00 AM"
  }
};

// --- Testing the functions ---
localScopeExample();
modifyCounts();
student1.introduce();
console.log("Classroom info:", classroom);
