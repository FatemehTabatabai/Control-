const span = document.getElementById("spantop");
const minus = document.getElementById("btnone");
const reset = document.getElementById("btnreset");
const plura = document.getElementById("btntwo");
let sum = 0;
console.log(sum);
minus.addEventListener("click", function () {
  sum = sum - 1;
  span.textContent = sum;
  if (sum < 0) {
    span.style.color = "red";
  }
});
reset.addEventListener("click", function () {
  sum = 0;
  span.textContent = sum;
  if (sum == 0) {
    span.style.color = "black";
  }
});

plura.addEventListener("click", function () {
  sum = sum + 1;
  span.textContent = sum;
   if (sum > 0) {
     span.style.color = "green";
   }
});
