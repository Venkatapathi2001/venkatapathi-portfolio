const words = [
  "Full Stack Developer",
  "React Developer",
  "Django Developer",
  "Python Programmer"
];

let wordIndex = 0;
let charIndex = 0;
let currentWord = "";
let isDeleting = false;

const typingElement = document.getElementById("typing");

function type() {

    currentWord = words[wordIndex];

    if(!isDeleting){

        typingElement.textContent =
        currentWord.substring(0,charIndex+1);

        charIndex++;

        if(charIndex === currentWord.length){

            isDeleting = true;

            setTimeout(type,1500);

            return;
        }

    }else{

        typingElement.textContent =
        currentWord.substring(0,charIndex-1);

        charIndex--;

        if(charIndex === 0){

            isDeleting = false;

            wordIndex =
            (wordIndex+1)%words.length;
        }
    }

    setTimeout(type,
    isDeleting ? 50 : 100);

}

type();