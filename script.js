document.getElementById("contactForm").addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const message = document.getElementById("message").value;

  if (name && email && message) {
    window.location.href = "success.html";
  } else {
    alert("Please fill out all fields before submitting.");
  }
});


function Time() {
  let date = new Date();
  let hour = date.getHours();
  let min = date.getMinutes();
  let sec = date.getSeconds();
  let sess = "AM";
  if (hour >= 12) {
    sess = "PM";
  }
  if (hour > 12) {
    hour = hour - 12;
  }
  if (hour === 12) {
    hour = 12;
  }

  if (hour < 10) {
    hour = "0" + hour;
  }
  if (min < 10) {
    min = "0" + min;
  }
  if (sec < 10) {
    sec = "0" + sec;
  }
  document.getElementById("time").textContent = `${hour}:${min}:${sec} ${sess} `;
  var weekday = date.toLocaleDateString("en-US", { weekday: "long" });
  var finaldate = date.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric"

  })
    .replace(/, /g, "-")
    .replace(/ /g, "-");
  document.getElementById("date").textContent = `${weekday}     ${finaldate}`;
  setTimeout(Time, 1000);

}
Time();


var themeBtn = document.querySelector(".theme-toggle")
themeBtn.addEventListener("click", function () {
  document.body.classList.toggle("dark-mode");

})
