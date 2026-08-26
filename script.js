

let celsiusInput = document.getElementById("celsius");
let fahrenheitInput = document.getElementById("fahrenheit");
let kelvinInput = document.getElementById("kelvin");

celsiusInput.addEventListener("input", computeTemp);
fahrenheitInput.addEventListener("input", computeTemp);
kelvinInput.addEventListener("input", computeTemp);


function computeTemp(event) {
 let value = Number(event.target.value);

  if (event.target.id === "celsius") {
    fahrenheitInput.value = (value * 9 / 5) + 32;
    kelvinInput.value = value + 273.15;
  } else if (event.target.id === "fahrenheit") {
    celsiusInput.value = (value - 32) * 5 / 9;
    kelvinInput.value = ((value - 32) * 5 / 9) + 273.15;
  } else if (event.target.id === "kelvin") {
    celsiusInput.value = value - 273.15;
    fahrenheitInput.value = ((value - 273.15) * 9 / 5) + 32;
  }
}
