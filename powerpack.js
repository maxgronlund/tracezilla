(function () {
  function helloWorld() {
    alert("hello world");
  }

  // Run when DOM is ready (safe with jQuery present or not)
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", helloWorld);
  } else {
    helloWorld();
  }
})();
