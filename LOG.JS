const username = document.querySelector("#username");
const email = document.querySelector("#email");
const password = document.querySelector("#password");
const confirmPassword = document.querySelector("#confirmPassword");
const courses=document.querySelector("#courses")
const form = document.querySelector("#form");

const showError = (input, message) => {
  let parentElement = input.parentElement;
  parentElement.classList.add('form-control', 'error');
  parentElement.classList.remove('success'); // Remove success class if present
  const small = parentElement.querySelector("small");
  const successIcon = parentElement.querySelectorAll("i")[0];
  const errorIcon = parentElement.querySelectorAll("i")[1];
  errorIcon.style.visibility = 'visible';
  successIcon.style.visibility = 'hidden';
  small.innerText = message;
};

const showSuccess = (input) => {
  let parentElement = input.parentElement;
  parentElement.classList.add('form-control', 'success');
  parentElement.classList.remove('error'); // Remove error class if present
  const successIcon = parentElement.querySelectorAll("i")[0];
  const errorIcon = parentElement.querySelectorAll("i")[1];
  errorIcon.style.visibility = 'hidden';
  successIcon.style.visibility = 'visible';
};

const checkEmpty = (elements) => {
  elements.forEach((element) => {
    if (element.value.trim() === '') {
      showError(element, 'Input required');
    } else {
      showSuccess(element);
    }
  });
};

const checkEmail=(email) =>{
    const reg= /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/;
    if (reg.test(email.value)){
        showSuccess(email);
    }else{
        showError(email,'invalid email')
    }
}

const checkPasswordLength=(input,mix,max) => {
    if(input.value.length<min){
        showError(input,`password atleast ${mix} character`);
    }else if (input.value.length>max){
        showError(input,`password maximum character is${max}`);
    }else{
        showSuccess(input);
    }
}

const checkCourses = (input) => {
  if (input.value.trim() === '') {
    showError(input, 'Select a course');
  } else {
    showSuccess(input);
  }
};
const gender = document.querySelector("#gender");

const checkGender = (input) => {
  if (input.value === "") {
    showError(input, "Select a gender");
  } else {
    showSuccess(input);
  }
};

form.addEventListener("submit", (event) => {
  event.preventDefault();
  checkEmpty([username, email, password, confirmPassword, courses]);
  checkEmail(email);
  checkPasswordLength(password, 6, 8);
  checkCourses(courses);
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  
  checkEmpty([username, email, password, confirmPassword,courses,gender]);
  checkEmail(email)
  checkPassword(password,6,8)
  checkCourses(courses)
  checkGender(gender);
  if([username, email, password, confirmPassword,courses,gender]){
    if(!checkpassword()){
      checkpassword()
      return
    }
    if(!Comfirmcheckpassword()){
      Comfirmcheckpassword
      return
    }else{
    alert('Form ka waa la diray')

  }
  }
});