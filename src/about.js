export function About() {
    const content = document.querySelector("#content");
    content.innerHTML = ""; // Clear existing content

    // --- About Section ---
    const aboutSection = document.createElement("div");
    aboutSection.id = "about-section";
    aboutSection.innerHTML = `
        <h1>About Us</h1>
        <p>
            At <strong>Carnivore Palace</strong>, we celebrate the art of barbecue from every corner of the globe. 
            Our mission is simple — to bring meat lovers an unforgettable culinary journey through fire-cooked flavors. 
            From the smoky, slow-cooked briskets of Texas to Brazil’s sizzling churrasco, the rich, aromatic tandoor of India, 
            and the savory Mediterranean kebabs, every dish is crafted to honor its regional heritage.
        </p>
        <p>
            We believe that great barbecue is more than just a meal — it’s a shared experience, a tradition, 
            and a celebration of bold, authentic flavors. Whether you’re a casual diner or a devoted carnivore, 
            Carnivore Palace promises a feast that excites the senses and satisfies the soul.
        </p>
        <p>
            Our team combines decades of international culinary expertise with a passion for genuine hospitality. 
            We work closely with local farmers and global spice traders to ensure every ingredient meets the highest standards of freshness and authenticity.
        </p>
    `;

    // --- Contact Section ---
    const contact = document.createElement("div");
    contact.id = "contact-section";
    contact.innerHTML = `
        <h2>Contact Us</h2>
        <p>We’d love to hear from you — whether it’s feedback, reservations, or catering inquiries!</p>
        <ul>
            <li><strong>General Manager:</strong> Sarah Mitchell — <a href="mailto:sarah@carnivorepalace.com">sarah@carnivorepalace.com</a> — +1 (212) 555-8042</li>
            <li><strong>Head Chef:</strong> Rafael Costa — <a href="mailto:rafael@carnivorepalace.com">rafael@carnivorepalace.com</a> — +1 (212) 555-8043</li>
            <li><strong>Guest Relations:</strong> Daniel Lee — <a href="mailto:daniel@carnivorepalace.com">daniel@carnivorepalace.com</a> — +1 (212) 555-8044</li>
        </ul>
    `;

    // --- Append to content ---
    content.appendChild(aboutSection);
    content.appendChild(contact);
}
