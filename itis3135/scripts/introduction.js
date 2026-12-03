document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("introform");
  const result = document.getElementById("results");
  const addCourseBtn = document.getElementById("addCourse");
  const clearBtn = document.getElementById("clear");
  const courseContainer = document.getElementById("fieldContainer");

  // Display result (defined before use to satisfy no-use-before-define)
  const showResult = () => {
    const firstName = document.getElementById("firstname").value.trim();
    const lastName = document.getElementById("lastname").value.trim();
    if (!firstName || !lastName) {
      alert("Please fill out all required fields!");
      return;
    }

    const middlename = document.getElementById("middlename").value;
    const nickname = document.getElementById("nickname").value;
    const statement = document.getElementById("statement").value;
    const date = document.getElementById("date").value;

    const pictureFile = document.getElementById("intropicture").files[0];
    let imgSrc = document.getElementById("intropicture").value;
    if (pictureFile) {
      imgSrc = URL.createObjectURL(pictureFile);
    }

    const divider = document.getElementById("divider").value;
    const mascotAdj = document.getElementById("mascotadj").value;
    const mascotAnimal = document.getElementById("mascotanimal").value;
    const picCaption = document.getElementById("caption").value;
    const personalStatement = document.getElementById("personalstatement").value;
    const personalbg = document.getElementById("personalbg").value;
    const professionalbg = document.getElementById("professionalbg").value;
    const academicbg = document.getElementById("academicbg").value;
    const primarypc = document.getElementById("primarypc").value;
    const primarylocation = document.getElementById("primarylocation").value;
    const altpclocation = document.getElementById("altpclocation").value;
    const funfact = document.getElementById("funfact").value;
    const extrafact = document.getElementById("extrafact").value;
    const quote = document.getElementById("quote").value;
    const quoteAuthor = document.getElementById("quotesource").value;

    const bullets = Array.from(document.querySelectorAll("#mainBullets input")).map((i) => i.value);
    const courses = Array.from(courseContainer.children).map((c) => ({
      dept: c.querySelector(".dept").value,
      num: c.querySelector(".num").value,
      name: c.querySelector(".courseName").value,
      reason: c.querySelector(".reason").value
    }));
    
    const cltweb = document.getElementById("cltweb").value;
    const githubio = document.getElementById("githubio").value;
    const github = document.getElementById("github").value;
    const freecodecamp = document.getElementById("freecodecamp").value;
    const codecademy = document.getElementById("codecademy").value;
    const linkedin = document.getElementById("linkedin").value;

    result.innerHTML = `
      <section class="introResult">
      <p class="left">${statement} - ${date}</p>
        
        <h6>${firstName} ${middlename} "${nickname}" ${lastName} ${divider} ${mascotAdj} ${mascotAnimal}</h6>
        
        <figure>
        <img src="${imgSrc}" alt="Picture of ${firstName}">
        <figcaption><em>${picCaption}</em></figcaption>
        </figure>
        <div class="container">
        <p class="left">${personalStatement}</p>
          <ul>
            <li><strong>Personal Background</strong>: ${personalbg} </li>
            <li><strong>Professional Background</strong>: ${professionalbg}</li>
            <li><strong>Academic Background</strong>: ${academicbg}</li>
            <li><strong>Primary Work Computer</strong>: ${primarypc}</li>
            <li><strong>Primary Work Location</strong>: ${primarylocation}</li>
            <li><strong>Alternate Computer and Location</strong>: ${altpclocation}</li>
            <li><strong>Fun Fact</strong>: ${funfact}</li>
            <li><strong>Extra Fact</strong>: ${extrafact}</li>
            ${bullets.map((b) => `<li>${b}</li>`).join("")}      <li><strong>Courses I'm Taking, & Why: </strong></li>
          <ol>
          ${courses.map((c) => `<li>${c.dept} ${c.num} â€“ ${c.name} (${c.reason})</li>`).join("")}
        </ol>
        </ul>
        <br>
        
        <blockquote>"${quote}"<br><br><em> ~ ${quoteAuthor}</em></blockquote><br><br>

        <p><a href="${cltweb}">CLT Web</a> ${divider} 
        <a href="${githubio}">GitHub.io</a> ${divider} 
        <a href="${github}">GitHub</a> ${divider} 
        <a href="${freecodecamp}">freeCodeCamp</a> ${divider}
        <a href="${codecademy}">Codecademy</a> ${divider}
        <a href="${linkedin}">LinkedIn</a>
        </p>
          
        </div>
        <button id="resetForm">Start Over</button>
      </section>
    `;

    document.getElementById("resetForm").addEventListener("click", () => {
      result.innerHTML = "";
      form.reset();
      form.style.display = "block";
    });

    form.style.display = "none";
  };

  // Prevent default form refresh
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    showResult();
  });

  // Reset restores default values (browser built-in)
  form.addEventListener("reset", () => {
    setTimeout(() => alert("Form reset to default values."), 100);
  });

  // Clear button empties all inputs
  clearBtn.addEventListener("click", () => {
    form.querySelectorAll("input, textarea").forEach((el) => {
      if (el.type !== "button" && el.type !== "submit" && el.type !== "reset")
        el.value = "";
    });
  });

  // Add new course section
  addCourseBtn.addEventListener("click", () => {
    const div = document.createElement("div");
    div.className = "course";
    div.innerHTML = `
      <label>Department: <input type="text" class="dept" required></label><br>
      <label>Number: <input type="text" class="num" required></label><br>
      <label>Name: <input type="text" class="courseName" required></label><br>
      <label>Reason: <input type="text" class="reason" required></label><br>
      <button type="button" class="removeCourse">Remove Course</button><br><br>
    `;
    courseContainer.appendChild(div);
  });

  // Delegate delete course
  courseContainer.addEventListener("click", (e) => {
    if (e.target.classList.contains("removeCourse")) {
      e.target.parentElement.remove();
    }
  });

});