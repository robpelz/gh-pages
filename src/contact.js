export function loadContact() {
  const content = document.getElementById("content");
  
  content.innerHTML = `
    <section>
      <h2>Contact Us</h2>
      <p>We'd love to hear from you!</p>
    </section>

    <section>
      <h3>Location</h3>
      <p>123 Main Street<br>
      Downtown District<br>
      City, State 12345</p>
    </section>

    <section>
      <h3>Hours</h3>
      <p>Monday - Saturday: 11:00 AM - 9:00 PM<br>
      Sunday: Closed</p>
    </section>

    <section>
      <h3>Get in Touch</h3>
      <p>Phone: (555) 123-4567<br>
      Email: info@mamaskitchen.com</p>
    </section>
  `;
}
