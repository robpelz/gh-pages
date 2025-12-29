export function loadHome() {
  const content = document.getElementById("content");
  
  content.innerHTML = `
    <section>
      <h2>Welcome</h2>
      <p>Welcome to Mama's Kitchen! We serve fresh, homemade meals daily.</p>
    </section>

    <section>
      <h2>Today's Menu</h2>
      <ul>
        <li>Spaghetti Carbonara - $12</li>
        <li>Grilled Chicken Salad - $10</li>
        <li>Vegetable Soup - $8</li>
        <li>Chocolate Cake - $6</li>
      </ul>
    </section>
  `;
}
