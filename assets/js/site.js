(function () {
  var REPO = "https://github.com/iamwaqasahmed/FDE-AI-Screening-Platform";

  function atRoot() {
    return location.pathname.indexOf("/modules/") === -1;
  }

  function prefix() {
    return atRoot() ? "" : "../";
  }

  function studentCopy(moduleNumber, lessonNumber) {
    var module = String(moduleNumber).padStart(2, "0");
    var lesson = String(lessonNumber).padStart(2, "0");
    return (
      REPO +
      "/blob/main/Module%20" +
      module +
      "/Lesson%20" +
      lesson +
      "/Student_Copy/README.md"
    );
  }

  function markCurrent(nav, page) {
    var links = nav.querySelectorAll("a[data-page]");
    for (var i = 0; i < links.length; i += 1) {
      if (links[i].getAttribute("data-page") === page) {
        links[i].setAttribute("aria-current", "page");
      }
    }
  }

  function renderChrome() {
    var root = prefix();
    var page = document.body.getAttribute("data-page") || "";
    var header = document.createElement("header");
    header.className = "site-header";
    header.innerHTML =
      '<a class="mark" href="' +
      root +
      'index.html">FDE</a>' +
      "<nav>" +
      '<a href="' +
      root +
      'index.html" data-page="home">Home</a>' +
      '<a href="' +
      root +
      'start.html" data-page="start">Start</a>' +
      '<a href="' +
      root +
      'path.html" data-page="path">Path</a>' +
      '<a href="' +
      REPO +
      '">Course files</a>' +
      "</nav>";
    markCurrent(header, page);

    var footer = document.createElement("footer");
    footer.className = "site-footer";
    footer.innerHTML =
      "<p>Self-paced Forward Deployed Engineering. The case is fictional. Nothing here is a real patient record.</p>" +
      '<p><a href="' +
      REPO +
      '">FDE-AI-Screening-Platform</a> holds the lessons, packets, and checks. Work there. Read here.</p>';

    var wrap = document.querySelector("main.wrap");
    wrap.insertBefore(header, wrap.firstChild);
    wrap.appendChild(footer);
  }

  window.FDE = {
    repo: REPO,
    studentCopy: studentCopy,
  };

  renderChrome();
})();
