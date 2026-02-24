var socket = io();

var ball = document.getElementById("ball");
var info = document.getElementById("info");

socket.on("motion", function (data) {
  info.innerHTML =
    "alpha: " +
    data.alpha +
    "<br>" +
    "beta: " +
    data.beta +
    "<br>" +
    "gamma: " +
    data.gamma;

  var x = map(data.gamma, -90, 90, 0, window.innerWidth);
  var y = map(data.beta, -90, 90, 0, window.innerHeight);

  ball.style.left = x + "px";
  ball.style.top = y + "px";
});

function map(value, inMin, inMax, outMin, outMax) {
  return ((value - inMin) * (outMax - outMin)) / (inMax - inMin) + outMin;
}
