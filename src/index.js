import "./styles.css";
import { loadHome } from "./home.js";
import { loadMenu } from "./menu.js";
import { loadContact } from "./contact.js";

function setActiveButton(buttonId) {
  // Remove active class from all buttons
  document.querySelectorAll("nav button").forEach(btn => btn.classList.remove("active"));
  // Add active class to clicked button
  document.getElementById(buttonId).classList.add("active");
}

// Add event listeners
document.getElementById("home-btn").addEventListener("click", () => {
  setActiveButton("home-btn");
  loadHome();
});

document.getElementById("menu-btn").addEventListener("click", () => {
  setActiveButton("menu-btn");
  loadMenu();
});

document.getElementById("contact-btn").addEventListener("click", () => {
  setActiveButton("contact-btn");
  loadContact();
});

// Load home page by default
setActiveButton("home-btn");
loadHome();

