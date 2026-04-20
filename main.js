var minutes = 5;
var seconds = 0;
var currminutes = minutes;
var currseconds = seconds;

var minute = null;
var seconddisplay = null;

// add triggers to everyone
window.onload = () => {
  minutedisplay = document.getElementById("minutedisplay");
  seconddisplay = document.getElementById("seconddisplay");

  const timerFn = () => {
    console.log("bro workk");
    if (currseconds == 0 && currminutes == 0) {
      clearInterval(timer);
      return;
    }

    if (currseconds == 0) {
      currseconds = 59;
      currminutes--;
    } else {
      currseconds--;
    }

    minutedisplay.innerText = currminutes;
    seconddisplay.innerText = currseconds;
    currminutes;
  };

  let timer = setInterval(() => {
    console.log("hi");
  }, 1);

  function setTimer() {
    console.log("hi");
    minutedisplay.innerText = minutes;
    seconddisplay.innerText = seconds;
    currminutes = minutes;
    currseconds = seconds;
    clearInterval(timer);
    timer = setInterval(timerFn, 1000);
  }
  setTimer();

  document.getElementById("minutes").onchange = (e) => {
    minutes = Number(e.target.value);
    setTimer();
  };

  document.getElementById("seconds").onchange = (e) => {
    seconds = Number(e.target.value);
    setTimer();
  };
};
