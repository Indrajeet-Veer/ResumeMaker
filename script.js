// script.js

function generateResume(){

  // INPUT VALUES
  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let phone = document.getElementById("phone").value;
  let about = document.getElementById("about").value;
  let skills = document.getElementById("skills").value;
  let education = document.getElementById("education").value;
  let experience = document.getElementById("experience").value;

  // OUTPUT VALUES
  document.getElementById("r-name").innerText = name;
  document.getElementById("r-email").innerText = email;
  document.getElementById("r-phone").innerText = phone;
  document.getElementById("r-about").innerText = about;
  document.getElementById("r-education").innerText = education;
  document.getElementById("r-experience").innerText = experience;

  // SKILLS
  let skillList = document.getElementById("r-skills");

  skillList.innerHTML = "";

  let skillArray = skills.split(",");

  skillArray.forEach(skill => {

    let li = document.createElement("li");

    li.innerText = skill.trim();

    skillList.appendChild(li);

  });

}


// DOWNLOAD PDF

function downloadPDF(){

  let resume = document.getElementById("resume");

  let options = {
    margin:1,
    filename:'resume.pdf',
    image:{ type:'jpeg', quality:1 },
    html2canvas:{ scale:2 },
    jsPDF:{ unit:'in', format:'letter', orientation:'portrait' }
  };

  html2pdf().set(options).from(resume).save();

}