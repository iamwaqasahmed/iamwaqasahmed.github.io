(function () {
  var links = document.querySelectorAll("[data-lesson]");
  for (var i = 0; i < links.length; i += 1) {
    var parts = links[i].getAttribute("data-lesson").split("-");
    links[i].href = FDE.studentCopy(parts[0], parts[1]);
  }
})();
