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
    // console.log("bro workk");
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
    seconddisplay.innerText = String(currseconds).padStart(2, 0);
    currminutes;
  };

  let timer = setInterval(() => {
    // console.log("hi");
  }, 1);

  function setTimer() {
    // console.log("hi");
    minutedisplay.innerText = minutes;
    seconddisplay.innerText = String(seconds).padStart(2, 0);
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

  document.getElementById("timer").ontouchstart = (e) => {
    console.log("beep");
    const touchTimer = setTimeout(() => {
      if (timer == null) {
        timer = setInterval(timerFn, 1000);
      } else {
        clearInterval(timer);
        timer = null;
      }
    }, 500);

    e.target.ontouchend = () => {
      if (touchTimer) clearTimeout(touchTimer);
    };
  };

  document.getElementById("timer").onmousedown = (e) => {
    e.preventDefault();

    if (timer == null) {
      timer = setInterval(timerFn, 1000);
    } else {
      clearInterval(timer);
      timer = null;
    }
  };

  document.getElementById("timer").ondblclick = (e) => {
    e.preventDefault();
    clearInterval(timer);
    timer = null;
  };

  document.getElementById("timer").onclick = (e) => {
    setTimer();

    // e.target.style.border = "solid 10px red";
  };
};
