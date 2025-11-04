// Array of fun facts
const facts = [
  "Honey never spoils — archaeologists found edible honey in ancient Egyptian tombs!",
  "Octopuses have three hearts and blue blood.",
  "Bananas are berries, but strawberries aren’t!",
  "The Eiffel Tower can grow taller in summer due to heat expansion.",
  "There are more stars in the universe than grains of sand on Earth.",
  "Sharks existed before trees.",
  "Wombat poop is cube-shaped.",
  "A day on Venus is longer than a year on Venus.",
  "Sloths can hold their breath longer than dolphins.",
  "Butterflies can taste with their feet.",
  "Dolphins have names for each other.",
  "Sea otters hold hands while sleeping to keep from drifting apart.",
  "A group of flamingos is called a 'flamboyance'.",
  "Pineapples take about two years to grow.",
  "There’s a species of jellyfish that is immortal.",
  "A blue whale’s heart is the size of a small car.",
  "Some cats are allergic to humans.",
  "The shortest war in history lasted 38 minutes.",
  "Koalas have fingerprints almost identical to humans.",
  "The first oranges weren’t orange, they were green.",
  "Humans share 60% of their DNA with bananas.",
  "Sloths can rotate their heads almost 360 degrees.",
  "There’s a tree called the ‘Tree of 40 Fruit’ that grows 40 different kinds of fruit.",
  "The fingerprints of a koala are so similar to humans that they can confuse crime scene investigators.",
  "A jiffy is an actual unit of time — about 1/100th of a second.",
  "There’s a species of frog that can freeze completely and come back to life.",
  "Some turtles can breathe through their butts.",
  "Sharks can live up to 500 years.",
  "Sea cucumbers can eject their internal organs to defend themselves.",
  "The world's oldest known pants are over 3,000 years old."
];

// Select the HTML elements
const factBox = document.getElementById('fact-box');
const newFactBtn = document.getElementById('new-fact-btn');

// Function to show a random fact
function showRandomFact() {
  const randomIndex = Math.floor(Math.random() * facts.length);
  factBox.textContent = facts[randomIndex];
}

// Add event listener to the button
newFactBtn.addEventListener('click', showRandomFact);

// Show a fact immediately when the page loads
showRandomFact();

