const stars = Array.from(new Array(5), (_, i) => document.querySelector(`#star-${i + 1}`));
let rating = 0;
let hover = 0;
let updateRef = NaN;

function updateStars() {
  for (let i = 0; i < stars.length; i++) {
    stars[i].setAttribute("data-hovered", i <= hover - 1);
    stars[i].setAttribute("data-selected", i <= rating - 1);
  }
  updateRef = NaN;
}

stars.forEach((star, i) => {
  if (star instanceof HTMLButtonElement) {
    star.addEventListener("mouseover", () => {
      hover = i + 1;

      if (isNaN(updateRef)) {
        updateRef = requestAnimationFrame(updateStars);
      }
    });

    star.addEventListener("mouseout", () => {
      hover = 0;

      if (isNaN(updateRef)) {
        updateRef = requestAnimationFrame(updateStars);
      }
    }, { capture: true });

    star.addEventListener("click", () => {
      rating = i + 1;

      if (isNaN(updateRef)) {
        updateRef = requestAnimationFrame(updateStars);
      }
    });
  }
}, []);

let endpointUrl = "";
let eventRef = "";
const submitBtn = document.querySelector("#submit");
const endpointInput = document.querySelector("#endpoint-url");
const eventInput = document.querySelector("#event-ref");

function updateSubmitBtn() {
  if (submitBtn instanceof HTMLButtonElement) {
    submitBtn.disabled = endpointUrl === "" || eventRef === "";
  }
}

if (endpointInput instanceof HTMLInputElement) {
  endpointInput.addEventListener("input", () => {
    endpointUrl = endpointInput.value.trim();
    updateSubmitBtn();
  });
}

if (eventInput instanceof HTMLInputElement) {
  eventInput.addEventListener("input", () => {
    eventRef = eventInput.value.trim();
    updateSubmitBtn();
  });
}

updateSubmitBtn();

const form = document.querySelector("#rating-form");
let inertRef = NaN;

function updateInert(value) {
  if (isNaN(inertRef) === false) {
    cancelAnimationFrame(inertRef);
  }

  inertRef = requestAnimationFrame(() => {
    if (value === true) {
      form.setAttribute("inert", "true");
    } else {
      form.removeAttribute("inert");
    }
  });
}

if (form instanceof HTMLFormElement) {
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    updateInert(true);

    try {
      const response = await fetch(endpointUrl, {
        method: "POST",
        body: JSON.stringify({
          eventRef: eventRef,
          data: { rating: rating.toString() },
        }),
      });

      if (response.ok === true) {
        alert("Event sent successfully");
      } else if (response.status === 400) {
        alert("Event rejected");
      } else {
        alert("Could not send event");
      }
    } catch (error) {
      console.error(error);
      alert("Error sending event");
    }

    updateInert(false);
  });
}
