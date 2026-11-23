const formElement = document.getElementById("introform");
  formElement.addEventListener("submit", (e) => e.preventDefault()); // prevents page refresh / default behavior

const fieldContainer=document.getElementById("fieldContainer");

const addCourseButton=document.getElementById("addCourse");
const submitButton=document.getElementById("submit");
const removeCourseButton=document.getElementById("removeCourse");

const clearButton = document.getElementById("clear");
const inputs = Array.from(document.querySelectorAll("form input"));
const textAreas = Array.from(document.querySelectorAll("form textarea"));
clearButton.addEventListener("click", function () {
  inputs.forEach((input) => (input.value = ""));
  textAreas.forEach((textarea) => (textarea.value = ""));
});

function addCourse(){
//create wrapper div
  const wrapper = document.createElement("div");
  wrapper.classList.add("fieldWrapper");

  //create new input
  const newCourseLabel = document.createElement("label");
  newCourseLabel.textContent = "Course Name: ";

  const newCourseName = document.createElement("input");
  newCourseName.type = 'text';
  newCourseName.placeholder = "XXXX1234 - Course Name";

  const newReasonLabel = document.createElement("label");
  newReasonLabel.textContent = "Reason For Taking: ";

  const newCourseReason = document.createElement("textarea");
  newCourseReason.placeholder = "Insert reason for taking this course.";

  const removeCourseButton = document.createElement("button");
  removeCourseButton.type = "button";
  removeCourseButton.innerText = 'Remove Course';
  removeCourseButton.classList.add("removeCourse");
  

  wrapper.appendChild(newCourseLabel);
  wrapper.appendChild(newCourseName);
  wrapper.appendChild(document.createElement("br"));
  wrapper.appendChild(newReasonLabel);
  wrapper.appendChild(document.createElement("br"));
  wrapper.appendChild(newCourseReason);
  wrapper.appendChild(document.createElement("br"));
  wrapper.appendChild(removeCourseButton);
  wrapper.appendChild(document.createElement("br"));
  wrapper.appendChild(document.createElement("br"));

  fieldContainer.appendChild(wrapper);
  removeCourseButton.addEventListener("click", () => {
    fieldContainer.removeChild(wrapper);
  });
}

addCourseButton.addEventListener("click", addCourse);

document.querySelectorAll(".removeCourse").forEach((button) => {
  button.addEventListener("click", (e) => {
    const wrapper = e.target.parentElement;
    fieldContainer.removeChild(wrapper);
  });
});

function loadImage(){
  var image = document.getElementById('intropicture').files[0];

  const imageUrl = URL.createObjectURL(image);

  var text="<img src=\"" + imageUrl + "\" >";
  document.getElementById('loadImage').innerHTML = text;
}

function generateIntro(){
  //assign all variables to their respective getElementByID(thatElement)
  //getElementByID(picture).files[0];
  //result.innerHTML
  //do courses as an array
  //make a section for the result, then format like 
  //add button to reset form
}

submitButton.addEventListener("click", generateIntro);



