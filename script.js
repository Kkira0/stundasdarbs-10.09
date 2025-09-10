const btn = document.getElementById("newJokeBtn");
const setupEl = document.getElementById("part");
const punchEl = document.getElementById("punchline");
const cardEl = document.getElementById("card");
btn.addEventListener("click", loadJoke());

async function loadJoke() {
  console.log("sdsd");
  cardEl.classList.add('hidden');
console.log("sdsd");
  try {
    let response = await fetch('https://v2.jokeapi.dev/joke/Any?type=twopart');
    if (!response.ok) {
       throw new Error(`HTTP: ${response.status}`);
      }

    const data = await response.json();

    setupEl.textContent   = data.part;
    punchEl.textContent   = data.punchline;
    cardEl.classList.remove('hidden');

  } catch (err) {
    console.error(err);
    '❗️ Something went wrong. Please try again.';
  }
}

// newJokeBtn.addEventListener('submit', loadJoke());
