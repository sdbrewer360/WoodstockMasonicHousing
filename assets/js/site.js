/*
  Small helpers for two pages. Everything else on the site is plain HTML.
  - rent.html: the rent estimator reads its numbers from the form.
  - gallery.html: photos open in a viewer. Without JavaScript, each photo
    still opens as a normal image link.
*/
(function () {
  "use strict";

  var money = new Intl.NumberFormat("en-CA", {
    style: "currency",
    currency: "CAD"
  });

  function roundCents(value) {
    return Math.round(value * 100) / 100;
  }

  function setupEstimator() {
    var form = document.getElementById("rent-estimator");
    if (!form) {
      return;
    }

    var incomeInput = document.getElementById("net-income");
    var output = document.getElementById("rent-result");
    var heat = Number(form.getAttribute("data-heat"));
    var percent = Number(form.getAttribute("data-percent"));

    function selectedSatellite() {
      var chosen = form.querySelector('input[name="satellite"]:checked');
      return chosen ? Number(chosen.value) : 0;
    }

    function calculate() {
      var raw = incomeInput.value.trim();
      output.replaceChildren();

      if (raw === "") {
        var waiting = document.createElement("p");
        waiting.textContent = "Enter a net income above to see an estimate.";
        output.appendChild(waiting);
        return;
      }

      var income = Number(raw);
      if (!isFinite(income) || income < 0) {
        var invalid = document.createElement("p");
        invalid.textContent = "Please enter the net income from the T4 as a number that is zero or greater.";
        output.appendChild(invalid);
        return;
      }

      var satellite = selectedSatellite();
      var monthlyShare = roundCents((income * (percent / 100)) / 12);
      var afterHeat = roundCents(monthlyShare - heat);
      var rent = roundCents(afterHeat + satellite);

      var label = document.createElement("p");
      label.textContent = "Estimated monthly rent";
      var total = document.createElement("span");
      total.className = "total";
      total.textContent = money.format(rent);
      label.appendChild(total);

      var steps = document.createElement("ol");
      steps.className = "steps";
      [
        percent + "% of " + money.format(income) + " is " + money.format(roundCents(income * (percent / 100))) + " a year.",
        "Divided by 12 is " + money.format(monthlyShare) + " a month.",
        "Less " + money.format(heat) + " heat assistance is " + money.format(afterHeat) + ".",
        "Plus " + money.format(satellite) + " satellite TV is " + money.format(rent) + "."
      ].forEach(function (text) {
        var item = document.createElement("li");
        item.textContent = text;
        steps.appendChild(item);
      });

      output.appendChild(label);
      output.appendChild(steps);

      if (rent <= 0) {
        var low = document.createElement("p");
        low.textContent = "At this income the published formula is at or below zero. Please call us. The Board confirms the actual rent.";
        output.appendChild(low);
      }
    }

    incomeInput.addEventListener("input", calculate);
    form.addEventListener("change", calculate);
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      calculate();
    });
    calculate();
  }

  function setupGallery() {
    var links = document.querySelectorAll("[data-lightbox]");
    if (!links.length || typeof HTMLDialogElement === "undefined") {
      return;
    }

    var dialog = document.createElement("dialog");
    dialog.className = "lightbox";
    dialog.setAttribute("aria-label", "Photo viewer");

    var bar = document.createElement("div");
    bar.className = "lightbox-bar";
    var closeButton = document.createElement("button");
    closeButton.type = "button";
    closeButton.className = "lightbox-close";
    closeButton.textContent = "Close";
    bar.appendChild(closeButton);

    var image = document.createElement("img");
    image.alt = "";
    var caption = document.createElement("p");
    caption.className = "lightbox-caption";

    dialog.appendChild(bar);
    dialog.appendChild(image);
    dialog.appendChild(caption);
    document.body.appendChild(dialog);

    var lastLink = null;

    function closeViewer() {
      if (dialog.open) {
        dialog.close();
      }
    }

    closeButton.addEventListener("click", closeViewer);
    dialog.addEventListener("click", function (event) {
      if (event.target === dialog) {
        closeViewer();
      }
    });
    dialog.addEventListener("close", function () {
      if (lastLink) {
        lastLink.focus();
      }
    });

    links.forEach(function (link) {
      link.addEventListener("click", function (event) {
        var thumb = link.querySelector("img");
        var cap = link.querySelector(".caption");
        image.src = link.href;
        image.alt = thumb ? thumb.alt : "";
        caption.textContent = cap ? cap.textContent : "";
        lastLink = link;
        event.preventDefault();
        dialog.showModal();
        closeButton.focus();
      });
    });
  }

  setupEstimator();
  setupGallery();
})();
