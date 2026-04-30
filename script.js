// Array of day names
const dayNames = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

// get Day Name
document.getElementById("getNameToday").addEventListener("click", () => {
  getNameOfToday();
});

// get born day
document.getElementById("passDayFromBorn").addEventListener("click", () => {
  bornDay();
});

//  find next birthday
document.getElementById("nextBirthday").addEventListener("click", () => {
  nextbirthday();
});

// tell time 1
document.getElementById("telTime1").addEventListener("click", () => {
  tellTime();
});

// tell time 2
document.getElementById("telTime2").addEventListener("click", () => {
  tellTime();
});

// tell time 3
document.getElementById("telTime3").addEventListener("click", () => {
  tellTime();
});

// calculate tax
document.getElementById("clculateTax").addEventListener("click", () => {
  calculateTax();
});

// total calculate
document.getElementById("totalCalculate").addEventListener("click", () => {
  totalcalculate();
});

// make function for day
function getNameOfToday() {
  let rightNowDate = new Date();
  console.log(rightNowDate);

  let theDay = rightNowDate.getDay();
  console.log(theDay);

  let nameOfDay = dayNames[theDay];
  console.log(nameOfDay);

  document.getElementById("outputResult").innerHTML = nameOfDay;
}

// make function for born day
function bornDay() {
  let dob = document.getElementById("textInput").value;
  console.log("Input DOB:", dob);

  let bornDate = new Date(dob);
  console.log("Born Date object:", bornDate);

  let dayOfWeek = dayNames[bornDate.getDay()];
  console.log("Born on:", dayOfWeek);

  document.getElementById(
    "outputResult"
  ).innerHTML = `You were born ${dayOfWeek}`;
}

// make function for next birthday find
function nextbirthday() {
  let input = document.getElementById("textInput").value;

  if (!input) {
    document.getElementById("outputResult").innerHTML =
      "Please enter your birthday!";
    return;
  }

  const today = new Date();
  const birthDate = new Date(input);

  let nextBirthday = new Date(
    today.getFullYear(),
    birthDate.getMonth(),
    birthDate.getDate(),
    birthDate.getHours(),
    birthDate.getMinutes()
  );

  const diffTime = nextBirthday - today;
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

  document.getElementById(
    "outputResult"
  ).innerHTML = `Your next birthday is in ${diffDays} days`;
}

// make function for tellTime
function tellTime() {
  let now = new Date();
  let theHour = now.getHours();
  let theMinut = now.getMinutes();
  let theSecond = now.getSeconds();
  document.getElementById("outputResult").innerHTML +=
    " <br />You clicked the button @" +
    theHour +
    ":" +
    theMinut +
    ":" +
    theSecond;
  document.getElementById("outputResult").style.paddingLeft = "20px";
}

// make function for calculate tax
function calculateTax() {
  let price = +prompt("Enter price");
  let texRate = 17;
  let tax = (price * texRate) / 100;
  document.getElementById("outputResult").innerHTML = tax;
}

// make function for total calculation
function totalcalculate() {
  let price = +prompt("Enter price");
  let taxRate;

  if (price < 1000) {
    taxRate = 8;
  } else {
    taxRate = 17;
  }

  let tax = price * taxRate / 100;
  let total = price + tax;
  console.log(total)

  document.getElementById("outputResult").innerHTML = total;
  return total;
}


