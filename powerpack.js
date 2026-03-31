(function (global) {
  const Powerpack = {
    helloWorld() {
      alert("hello world");
    },

    init() {
      this.helloWorld();
    }
  };

  // expose ONE global (like Bootstrap does)
  global.Powerpack = Powerpack;

  // auto init (DOM ready safe)
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => Powerpack.init());
  } else {
    Powerpack.init();
  }

})(window);