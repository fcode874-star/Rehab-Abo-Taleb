let questionCount = document.querySelector(".count")
let bulletspan = document.querySelector(".spans")
let quizarea = document.querySelector(".quiz-area")
let answerArea = document.querySelector(".answers-area")
let submit = document.querySelector(".submit-button")
let showResult = document.querySelector(".result")
let countdownElement = document.querySelector(".countdown")


let startindex = 0;
let rightAnswer = 0;
let countdownInterval;

function startQuiz(){
    document.querySelector("#quizSection").scrollIntoView({ behavior: "smooth" });
}

function getQuestions (){
    let myRequest = new XMLHttpRequest();

    myRequest.onreadystatechange = function(){
      if (this.readyState === 4 && this.status === 200) {
      let questionsObject = JSON.parse(this.responseText);
      let countObjectQ = questionsObject.length;
      createBullets(countObjectQ)
      addQuestionData(questionsObject[startindex],countObjectQ)

      clearInterval(countdownInterval);
      countdown(20 , countObjectQ);

      submit.onclick = () => {
        theRightAnswer = questionsObject[startindex].correctAnswer;
        startindex++;
        checkAnswer(theRightAnswer,countObjectQ);
        

        quizarea.innerHTML = "";
        answerArea.innerHTML = "";

        addQuestionData(questionsObject[startindex],countObjectQ)

        handleBullets();
        clearInterval(countdownInterval);
        countdown(20 , countObjectQ);
        showResults(countObjectQ);
      }

      }
    };
    myRequest.open("GET","qustion.json",true);
    myRequest.send();
    }


getQuestions()

function createBullets(num){
    questionCount.innerHTML = num;

    for(let i = 1 ; i < num ; i++){
        let theBullet = document.createElement("span");
        if(i==1){
            theBullet.className = "on";
        }
        bulletspan.appendChild(theBullet);
    }
}

function addQuestionData(obj , count){
    if (startindex < count){
        let questionTitle = document.createElement("h2")
    let questionText = document.createTextNode(obj.title)

    questionTitle.appendChild(questionText)
    quizarea.appendChild(questionTitle)

    for(let i = 1 ; i <= 4 ; i++){
        let mainDiv = document.createElement("div");
        mainDiv.className = "answer";

        let radioinput = document.createElement("input");
        radioinput.name = 'question'
        radioinput.type = 'radio'
        radioinput.id = `answer${i}`
        radioinput.dataset.answer = obj[`answer${i}`]

        // create lable
        let thelable = document.createElement("label")
        thelable.htmlFor = `answer${i}`

        // create lable text
        let thelabletext = document.createTextNode(obj[`answer${i}`])

        thelable.appendChild(thelabletext)

        mainDiv.appendChild(radioinput)
        mainDiv.appendChild(thelable)

        answerArea.appendChild(mainDiv)
    }
    } 
}

function checkAnswer (rAnswer , count){
    let allAnswer = document.getElementsByName("question")
    let choose;

    for(let i = 0 ; i < allAnswer.length ; i++){
        if(allAnswer[i].checked){
            choose = allAnswer[i].dataset.answer;
        }
    }
    if(rAnswer === choose){
        rightAnswer++;
        console.log("good");
    }
}

function handleBullets (){
    let allBullets = bulletspan.children;
    let arrayOfSpan = Array.from(allBullets);

    arrayOfSpan.forEach((span,index) => {
        if (startindex === index){
            span.className = 'on';
        }
    })
}

function getLevel(score , count){
    let percentage = (score / count) * 100;

    if (percentage <= 20) return { level: "A1", desc: "Beginner" };
    if (percentage <= 40) return { level: "A2", desc: "Elementary" };
    if (percentage <= 60) return { level: "B1", desc: "Intermediate" };
    if (percentage <= 80) return { level: "B2", desc: "Upper Intermediate" };
    if (percentage <= 90) return { level: "C1", desc: "Advanced" };
    return { level: "C2", desc: "Proficient" };
}

function showResults (count){
    if (startindex === count){
        bulletspan.remove();
        answerArea.remove();
        quizarea.remove();
        submit.remove();
        countdownElement.remove();

        let result = getLevel(rightAnswer , count);

        showResult.innerHTML = `
            <div class="result-card">
                <div class="level-circle">${result.level}</div>
                <h2 class="result-title">${result.desc}</h2>
                <p class="result-score">${rightAnswer} out of ${count} correct answers</p>
            </div>
        `;
    }
}

function countdown (duration , count){

    if (startindex < count){
    countdownInterval = setInterval(function(){
        let minutes = parseInt(duration / 60);
        let seconds = parseInt(duration % 60);

        minutes = minutes < 10 ? `0${minutes}` : minutes;
        seconds = seconds < 10 ? `0${seconds}` : seconds;

        countdownElement.innerHTML = `${minutes}:${seconds}`;

        if (duration <= 5){
            countdownElement.classList.add("time-warning");
        } else {
            countdownElement.classList.remove("time-warning");
        }

        if (--duration < 0) {
        clearInterval(countdownInterval);
        submit.click();
         }
    },1000)
}
}