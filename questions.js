function toConfirm() {
    const transformToLowerCase = (youraddress.value).toLowerCase()

    if (transformToLowerCase == "") {
        show.textContent = "Enter your address"
    }

    else {
        show.textContent = transformToLowerCase
    }
}





// To remove extra spaces

function toSubmitEssay() {
    const trimAllSpaces = (essay.value).replace(/\s+/g, " ")

    if (trimAllSpaces == "") {
        showEssay.textContent = "Kindly enter your texts"
    }

    else {
        showEssay.textContent = trimAllSpaces
    }

}



//Discount in taki groceries store

function toCheckDiscount() {
    const yourCart = Number(cart.value);
    const discount = "...."

    if (yourCart == "" || yourCart == 0) {
        showDiscount.textContent = "Enter the number of items in your Cart "
    }

    else if (yourCart < 0) {
        showDiscount.textContent = " Number of items cannot be negative"
    }

    else if (yourCart % 2 == 0) {
        showDiscount.textContent = " The number of items in your cart is " + yourCart +
            " Therefore You are eligigble for " + discount + " discount"
    }

    else {
        showDiscount.textContent = " The number of items in your cart is " + yourCart +
            " And You are not eligible for any discount"
    }
}



//Laotech weather

function toCheckWeather() {
    const myWeather = Number(weather.value);

    if (myWeather == "" || myWeather == 0) {
        showWeather.textContent = "Enter the today's temperature "
    }

    else if (myWeather <= 19) {
        showWeather.textContent = " The temperature is " + myWeather + "℃" + " and That's Cold "
    }

    else if (myWeather > 19 && myWeather <= 28) {
        showWeather.textContent = " The temperature is " + myWeather + "℃" + " and That's Warm "
    }

    else {
        showWeather.textContent = " The temperature is " + myWeather + "℃" + " and That's hot "

    }


}


// Bmi Result

function toCalcBMI() {
    let weightt = Number(weight.value);
    let heightt = Number(height.value);
    const formula = Number((weightt / (heightt ** 2)).toFixed(2))

    if (weightt == "" || heightt == "") {
        showBMI.textContent = "Fill the empty space(s)"
    }

    else if (formula < 18.5) {
        showBMI.textContent = "Your BMI is " + formula + " and you are Underweight. You have to eat more and more!"
    }

    else if (formula >= 18.5 && formula <= 24.9) {
        showBMI.textContent = "Your BMI is " + formula + " and you are Normal.  Keep it up!"
        console.log(formula);


    }

    else if (formula >= 25 && formula <= 29.9) {
        showBMI.textContent = "Your BMI is " + formula + " and you are Overweight.  Keep it down!"

    }

    else {
        showBMI.textContent = "Your BMI is " + formula + " and you are Obese.  Visit a consultant as soon as possible!"

    }

}




//game company

function toSubmitUsername() {

    const userName = usernamess.value;
    const validNames = /^[A-Za-z0-9_]+$/

    if (userName == "") {
        wellcomeTheUser.textContent = "Enter your Username"
    }

    else if (!validNames.test(userName)) {
        wellcomeTheUser.textContent = "Invalid Username, The username must not contain any sppecial character except only Underscore"
    }

    else {
        wellcomeTheUser.textContent = " Yah welcome Dear " + userName
    }
}







// AIRLINE LUGGAGE

function toWeightLuggage() {
    let luggage = Number(luggages.value);


    if (luggage == "" || luggage <= 0) {
        showLuggage.textContent = "Fill the empty space(s)"
    }

    else if (luggage < 20) {
        showLuggage.textContent = "Your luggage is " + luggage + "kg and it is underweight. "
    }

    else if (luggage >= 20 && luggage <= 30) {
        showLuggage.textContent = "Your luggage is " + luggage + "kg it is Allowed. "



    }

    else {
        showLuggage.textContent = "Your luggage is " + luggage + "kg and it is overweight. "

    }
}





// OAU
function checkMail() {
    let maill = oau.value;


    if (maill == "") {
        showmail.textContent = "Fill the empty space"
    }

    else if (maill.endsWith("@oauife.edu.ng")) {
        showmail.textContent = "True"
    }


    else {
        showmail.textContent = "False"

    }
}



// SECONDARY SCHOOL 
function checkGrade() {
    let studentsGrade = Number(grade.value);

    if (studentsGrade == "") {
        showGrade.textContent = "Enter your score to know your grade"
    }

    else if (studentsGrade < 0) {
        showGrade.textContent = " Your score can't be negative"

    }

    else if (studentsGrade >= 0 && studentsGrade <= 39) {
        showGrade.textContent = " F (Fail!)"

    }


    else if (studentsGrade >= 40 && studentsGrade <= 49) {
        showGrade.textContent = " D (Pass!)"

    }

    else if (studentsGrade >= 50 && studentsGrade <= 59) {
        showGrade.textContent = " C (Good!)"

    }


    else if (studentsGrade >= 60 && studentsGrade <= 69) {
        showGrade.textContent = " B (Very Good!)"

    }

    else if (studentsGrade >= 70 && studentsGrade <= 100) {
        showGrade.textContent = " A (Excellent!)"

    }

    else {
        showGrade.textContent = " Enter a Valid score"

    }
}






// Discount 2
// Discount= Discount/100 ​× Amount

function calcDiscount() {


    let amountss = Number(yourprice.value);
    let firstDis = (5 / 100) * amountss
    let secondDis = (10 / 100) * amountss
    let thirdDis = (15 / 100) * amountss


    if (amountss == "") {
        showDis.textContent = "Enter your final price"
    }

    else if (amountss < 0) {
        showDis.textContent = "Your final price can't be negative! Onigbese"
    }

    else if (amountss < 5000) {
        showDis.textContent = "Your price is ₦" + amountss + " and you have no discount"
    }

    else if (amountss >= 5000 && amountss <= 10000) {
        showDis.textContent = "Your price is ₦" + amountss + " and you have ₦" + firstDis + " discount"

    }

     else if (amountss > 10000 && amountss <= 20000) {
        showDis.textContent = "Your price is ₦" + amountss + " and you have ₦" + secondDis + " discount"

    }

    else {
        showDis.textContent = "Your price is " + amountss + " and you have " + thirdDis + " discount"

    }


}

//Department
function toCheck() {
    let jambScore = yourScore.value;
    let myDepartment = department.value


    if (jambScore == "" || myDepartment == "") {
        showJamb.textContent = "Select your preffered course and enter you jamb score"
    }

    else if (jambScore > 400) {
        showJamb.textContent = "Enter an appropriate jamb score"
    }

    else if (jambScore >= 280 && myDepartment === "med") {
        showJamb.textContent = "You are eligible for this course"
    }

    else if (jambScore >= 250 && myDepartment === "eng") {
        showJamb.textContent = "You are eligible for this course"
    }

    else if (jambScore >= 220 && myDepartment === "sci") {
        showJamb.textContent = "You are eligible for this course"
    }

    else if (jambScore >= 200 && myDepartment === "arttt") {
        showJamb.textContent = "You are eligible for this course"
    }

    else {
        showJamb.textContent = "You are not eligible for this course"

    }


}










// inec

function calcBirth() {
    let myAge = Number(yourBirth.value);
    let myFormulaForAge = 2025 - myAge
    let eligibleAge = 18

    if (myAge == "") {
        showVote.textContent = "Kindly enter your year of birth"
    }

    else if (myFormulaForAge < 18) {
        showVote.textContent = "Your are " + myFormulaForAge + " years old And your are not eligible to vote until  you reach " + eligibleAge
    }

    else if (myAge < 0) {
        showVote.textContent = "Your birthYear cannot be negative"
    }

    else{
        showVote.textContent = 'You are eligible to vote! Welcome'
    }
}



