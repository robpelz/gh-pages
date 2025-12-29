export function loadMenu() {
  const content = document.getElementById("content");
  
  content.innerHTML = `
    <section>
      <h2>Our Menu</h2>
      <p>Fresh ingredients, homemade recipes</p>
    </section>

    <section>
      <h3>Main Dishes</h3>
      <ul>
        <li>Spaghetti Carbonara - $12</li>
        <li>Grilled Chicken Salad - $10</li>
        <li>Beef Lasagna - $14</li>
        <li>Vegetable Stir Fry - $11</li>
      </ul>
    </section>

    <section>
      <h3>Soups & Sides</h3>
      <ul>
        <li>Vegetable Soup - $8</li>
        <li>French Fries - $5</li>
        <li>Garden Salad - $6</li>
      </ul>
    </section>

    <section>
      <h3>Desserts</h3>
      <ul>
        <li>Chocolate Cake - $6</li>
        <li>Tiramisu - $7</li>
        <li>Ice Cream - $5</li>
      </ul>
    </section>
  `;
}
