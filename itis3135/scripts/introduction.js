const form = document.getElementById("introForm");

document.addEventListener("DOMContentLoaded", () => {
  const generateIntro = () => {
      const firstname = document.getElementById('firstname');
      const middlename = document.getElementById('middlename');
      const nickname = document.getElementById('nickname');
      const lastname = document.getElementById('lastname');
      const statement = document.getElementById('statement');
      const date = document.getElementById('date');
      const mascotadj = document.getElementById('mascotadj');
      const mascotanimal = document.getElementById('mascotanimal');
      const divider = document.getElementById('divider');
      const intropic = document.getElementById('intropicture').files[0];
      const caption = document.getElementById('caption');
      const personalstatement = document.getElementById('personalstatement');
      const personalbg = document.getElementById('personalbg');
      const professionalbg = document.getElementById('professionalbg');
      const academicbg = document.getElementById('academicbg');
      const primarypc = document.getElementById('primarypc');
      const primarylocation = document.getElementById('primarylocation');
      const altpclocation = document.getElementById('altpclocation');
      const funfact = document.getElementById('funfact');
      const extrafact = document.getElementById('extrafact');
      const quote = document.getElementById('quote');
      const quotesource = document.getElementById('quotesource');
      const courses = Array.from(document.getElementBysomething());
      const cltweb = document.getElementById('cltweb');
      const githubio = document.getElementById('githubio');
      const github = document.getElementById('github');
      const freecodecamp = document.getElementById('freecodecamp');
      const codecademy = document.getElementById('codecademy');
      const linkedin = document.getElementById('linkedin');
      const result = document.getElementById('results');


        result.innerHTML = `
        <p><em>${lastname}, ${firstname} ${middlename}</em></p><br>
        <p>${statement}</p><br><br>

        <h6>${firstname} ${middlename} "${nickname}" ${lastname} ${divider} ${mascotadj} ${mascotanimal}</h6>
        <figure>
          <img src="${intropic}">
          <figcaption><em>${caption}</em></figcaption>
        </figure>
        
        <div class="container">
          <p class="left">${personalstatement}</p>
          <ul>
            <li><strong>Personal Background:</strong> ${personalbg}</li>
            <li><strong>Professional Background:</strong> ${professionalbg}</li>
            <li><strong>Academic Background:</strong> ${academicbg}</li>
            <li><strong>Primary Work Computer:</strong> ${primarypc}</li>
            <li><strong>Primary Work Location:</strong> ${primarylocation}</li>
            <li><strong>Alternate Computer and Location:</strong> ${altpclocation}</li>
            <li><strong>Courses I'm Taking, & Why:</strong>
              <ol>
                  <li>this is where courses go bro i gotta figure this out</li>
              </ol>
            </li>
          </ul>
          <blockquote>${quote}<br><br><em> ~ ${quotesource}</em></blockquote><br>
        </div>
        <footer>
          <p>
            <a href="${cltweb}">CLT Web</a> ${divider}
            <a href="${githubio}">GitHub.io</a> ${divider}
            <a href="${github}">GitHub</a> ${divider}
            <a href="${freecodecamp}">FreeCodeCamp</a> ${divider}
            <a href="${codecademy}">Codecademy</a> ${divider}
            <a href="${linkedin}">LinkedIn</a> ${divider}
          </p>
        </footer>
        `;
};
});

form.addEventListener("submit", (e) => {
  e.preventDefault();
  generateIntro();
});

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

function generateHTML(){
  const container = document.getElementById();
  container.innerHTML=`

  `;
}

function generateJSON(){
  const container = document.getElementById();
  container.innerHTML=`
  <p>
  </p> 
  `;
}

function generateXML(){
  const container = document.getElementById();
  container.innerHTML=`
    
  `;
}



