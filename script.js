import { DateTime } from "https://cdn.skypack.dev/luxon";

const ageCalculatorInput = datepicker("#ageCalculatorInput");
const ageCalculatorCalculate = document.getElementById(
  "ageCalculatorCalculate",
);
const ageCalculatorResult = document.getElementById("ageCalculatorResult");

ageCalculatorCalculate.addEventListener("click", (event) => {
  event.preventDefault();

  let birthDate = document.getElementById(
    "ageCalculatorInput",
  ).value;

  if (!birthDate) {
    ageCalculatorResult.innerHTML = "Please enter your date of birth!";
    return;
  }

  let dateObj = DateTime.fromJSDate(new Date(birthDate));

  if (!dateObj.isValid) {
    ageCalculatorResult.innerHTML = "Invalid date format!";
    return;
  }

  const now = DateTime.now();

  if (
    dateObj.year > now.year ||
    (dateObj.year == now.year && dateObj.month > now.month) ||
    (dateObj.year == now.year &&
      dateObj.month === now.month &&
      dateObj.day > now.day)
  ) {
    ageCalculatorResult.innerHTML =
      "The birth date cannot be later than today!";
    return;
  }

  const { years, months } = DateTime.now()
    .diff(dateObj, ["years", "months"])
    .toObject();

  ageCalculatorResult.innerHTML = `You are <strong>${Math.floor(years)} years ${Math.floor(months)} months</strong> old`;
});
