export function Home() {
    const content = document.querySelector("#content");
    content.textContent = "";

    const heading = document.createElement("h1");
    heading.textContent = "Carnivore Palace"

    const description = document.createElement("div")
    description.innerHTML = `<h2>Description</h2>
         <p>The Carnivore Palace is a global grillhouse celebrating the world’s finest barbecue traditions under one roof. From the smoky briskets of Texas to Brazil’s sizzling churrasco, the spicy Indian tandoor, and the Mediterranean kebabs, every platter is a journey through authentic fire-cooked flavors. Each dish honors its regional heritage — slow-cooked, grilled, or flame-roasted to perfection — creating a true feast for meat lovers who crave bold, global barbecue experiences.</p>
         ` 

    const openingHours = document.createElement("div");
    openingHours.innerHTML = `
         <h2>Opening Hours</h2>
         <ul>
             <li><strong>Monday - Thursday:</strong> 11:00 AM - 10:00 PM</li>
             <li><strong>Friday - Saturday:</strong> 11:00 AM - 11:00 PM</li>
             <li><strong>Sunday:</strong> 11:00 AM - 9:00 PM</li>
         </ul>
    `

    const addresses = document.createElement("div");
    addresses.innerHTML = `
                            <h2>Address</h2>
                            <p>The Carnivore Palace — 123 Ember Lane, Suite A, New York, NY 10013</p>
                            <p>The Carnivore Palace — 420 Pitmaster Row, River North, Chicago, IL 60654</p>
                            <p>The Carnivore Palace — 88 Sear Street, West Hollywood, CA 90046</p>
                            <p>The Carnivore Palace — 501 Smokehouse Ave, South Congress, Austin, TX 78704</p>
                            <p>The Carnivore Palace — 210 Royal Grill Dr, Midtown, Atlanta, GA 30308</p>
    `

    content.appendChild(heading)
    content.appendChild(description)
    content.appendChild(openingHours)
    content.appendChild(addresses)
}