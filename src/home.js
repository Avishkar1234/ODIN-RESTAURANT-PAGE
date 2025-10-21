export function Home() {
    const content = document.querySelector("#content");
    content.textContent = "";

    // Main wrapper for the Home page
    const homeWrapper = document.createElement("div");
    homeWrapper.classList.add("home-wrapper");

    // Heading section
    const headingSection = document.createElement("div");
    headingSection.classList.add("home-heading");
    const heading = document.createElement("h1");
    heading.textContent = "Carnivore Palace";
    headingSection.appendChild(heading);

    // Description section
    const descriptionSection = document.createElement("div");
    descriptionSection.classList.add("home-description");
    descriptionSection.innerHTML = `
        <h2>Description</h2>
        <p>The Carnivore Palace is a global grillhouse celebrating the world’s finest barbecue traditions under one roof. From the smoky briskets of Texas to Brazil’s sizzling churrasco, the spicy Indian tandoor, and the Mediterranean kebabs, every platter is a journey through authentic fire-cooked flavors. Each dish honors its regional heritage — slow-cooked, grilled, or flame-roasted to perfection — creating a true feast for meat lovers who crave bold, global barbecue experiences.</p>
    `;

    // Opening hours section
    const hoursSection = document.createElement("div");
    hoursSection.classList.add("home-hours");
    hoursSection.innerHTML = `
        <h2>Opening Hours</h2>
        <ul>
            <li><strong>Monday - Thursday:</strong> 11:00 AM - 10:00 PM</li>
            <li><strong>Friday - Saturday:</strong> 11:00 AM - 11:00 PM</li>
            <li><strong>Sunday:</strong> 11:00 AM - 9:00 PM</li>
        </ul>
    `;

    // Address section
    const addressSection = document.createElement("div");
    addressSection.classList.add("home-address");
    addressSection.innerHTML = `
        <h2>Address</h2>
        <p>The Carnivore Palace — 123 Ember Lane, Suite A, New York, NY 10013</p>
        <p>The Carnivore Palace — 420 Pitmaster Row, River North, Chicago, IL 60654</p>
        <p>The Carnivore Palace — 88 Sear Street, West Hollywood, CA 90046</p>
    `;

    // Append all sections to the wrapper
    homeWrapper.appendChild(headingSection);
    homeWrapper.appendChild(descriptionSection);
    homeWrapper.appendChild(hoursSection);
    homeWrapper.appendChild(addressSection);

    // Append wrapper to content
    content.appendChild(homeWrapper);
}
