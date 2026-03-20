let name = localStorage.getItem("user");
document.getElementById("welcome").innerText = "Welcome " + name;

function calculate() {
  let total = document.getElementById("total").value;
  let attended = document.getElementById("attended").value;

  let percent = (attended / total) * 100;

  document.getElementById("result").innerText = percent.toFixed(2) + "%";
}