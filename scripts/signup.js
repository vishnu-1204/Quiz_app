document.querySelector('.login-button').addEventListener('click', () =>{
    var emailContainer = document.querySelector('.js-email');
    var email = emailContainer.value;
    var passwordElement = document.querySelector('.js-password');
    let password = passwordElement.value;
    var validRegex = /\w+@\w+\.\w+/;
    if(email == null || email == ""){
        alert("Enter your email id")
    }
    else if(password.length>=6){
        alert("Password must be long")
    }
})
