function showModal() {
  document.getElementById("myModal").style.display = "flex";
}
function showModal2() {
  document.getElementById("myModal2").style.display = "flex";
}

function unlockKeypad() {
  for (let i = 0; i <= 9; i++) {
    document.getElementById(i).classList.remove("disabled");
  }
}

function hideModal() {
  document.getElementById("myModal").style.display = "none";
}

function hideModal2() {
  document.getElementById("myModal2").style.display = "none";
}

function keypadWrong(x) {
  x.classList.add("red");
  document.getElementById("error").play();

  setTimeout(function () {
    document.getElementById("myModal").style.display = "none";
    document.getElementById("1").classList.remove("green");
    document.getElementById("3").classList.remove("green");
    document.getElementById("5").classList.remove("green");
    document.getElementById("0").classList.remove("red");
    document.getElementById("2").classList.remove("red");
    document.getElementById("4").classList.remove("red");
    document.getElementById("6").classList.remove("red");
    document.getElementById("7").classList.remove("red");
    document.getElementById("9").classList.remove("red");
  }, 300);
}

function oneClicked() {
  document.getElementById("1").classList.add("green");
  document.getElementById("correct").play();
  keypadRight();
}

function threeClicked() {
  document.getElementById("3").classList.add("green");
  document.getElementById("correct").play();
  keypadRight();
}

function fiveClicked() {
  document.getElementById("5").classList.add("green");
  document.getElementById("correct").play();
  keypadRight();
}

function eightClicked() {
  document.getElementById("8").classList.add("green");
  document.getElementById("correct").play();
  keypadRight();
}

function nextEscapeRoomPage() {
  window.location.href = "https://htrzrf.csb.app/";
}

function keypadRight() {
  let one = document.getElementById("1");
  let three = document.getElementById("3");
  let five = document.getElementById("5");
  let eight = document.getElementById("8");
  let modal = document.getElementById("myModal");
  if (
    one.classList.contains("green") &&
    three.classList.contains("green") &&
    five.classList.contains("green") &&
    eight.classList.contains("green")
  ) {
    document.getElementById("lockopen").play();
    modal.style.backgroundImage = 'url("images/access.png")';
    modal.style.backgroundSize = "cover";
    modal.style.backgroundPosition = "center";

    setTimeout(function () {
      modal.style.backgroundImage = 'url("images/hallway.png")';
      document.getElementById("row").classList.add("clickable1");
      document
        .getElementById("row")
        .setAttribute("onclick", "nextEscapeRoomPage()");
    }, 5000);

    document.querySelector("#myModal .close").remove();
    document.getElementById("1").classList.remove("green");
    document.getElementById("3").classList.remove("green");
    document.getElementById("5").classList.remove("green");
    document.getElementById("8").classList.remove("green");
    document.getElementById("0").classList.remove("red");
    document.getElementById("2").classList.remove("red");
    document.getElementById("4").classList.remove("red");
    document.getElementById("6").classList.remove("red");
    document.getElementById("7").classList.remove("red");
    document.getElementById("9").classList.remove("red");
    document.getElementById("0").removeAttribute("onclick");
    document.getElementById("1").removeAttribute("onclick");
    document.getElementById("2").removeAttribute("onclick");
    document.getElementById("3").removeAttribute("onclick");
    document.getElementById("4").removeAttribute("onclick");
    document.getElementById("5").removeAttribute("onclick");
    document.getElementById("6").removeAttribute("onclick");
    document.getElementById("7").removeAttribute("onclick");
    document.getElementById("8").removeAttribute("onclick");
    document.getElementById("9").removeAttribute("onclick");
    document.getElementById("0").classList.remove("clickable1");
    document.getElementById("1").classList.remove("clickable1");
    document.getElementById("2").classList.remove("clickable1");
    document.getElementById("3").classList.remove("clickable1");
    document.getElementById("4").classList.remove("clickable1");
    document.getElementById("5").classList.remove("clickable1");
    document.getElementById("6").classList.remove("clickable1");
    document.getElementById("7").classList.remove("clickable1");
    document.getElementById("8").classList.remove("clickable1");
    document.getElementById("9").classList.remove("clickable1");
  }
}
