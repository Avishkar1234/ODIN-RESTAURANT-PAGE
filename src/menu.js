export function Menu() {
    content.textContent = "";

    const american = document.createElement("div");
    const americanHead = document.createElement("h1")
    const americanPara = document.createElement("p")

    americanHead.textContent = "American BBQ"
    americanPara.textContent = "Slow-cooked to smoky perfection, our BBQ features tender brisket, juicy ribs, pulled pork, and grilled sausages, each infused with bold regional flavors. From tangy Carolina sauces to rich Texas smoke, it’s a true celebration of American barbecue tradition."

    const korean = document.createElement("div");
    const koreanHead = document.createElement("h1")
    const koreanPara = document.createElement("p")

    koreanHead.textContent = "Korean BBQ"
    koreanPara.textContent = "A sizzling tableside feast where marinated meats like bulgogi, galbi, and spicy pork are grilled to perfection. Served with fresh lettuce wraps, kimchi, and flavorful dipping sauces, it’s an interactive dining experience bursting with sweet, savory, and smoky Korean flavors."

    const japan = document.createElement("div");
    const japanHead = document.createElement("h1");
    const japanPara = document.createElement("p");

    japanHead.textContent = "Japanese Yakitori";
    japanPara.textContent = "Tender skewers of bite-sized chicken, grilled over smoky charcoal and glazed with a sweet-savory tare sauce. Served with simple seasonings and fresh sides, Yakitori captures the essence of Japan’s street food — elegant, flavorful, and perfectly balanced."

    const india = document.createElement("div");
    const indiaHead = document.createElement("h1");
    const indiaPara = document.createElement("p")

    indiaHead.textContent = "Indian Tandoori";
    indiaPara.textContent = "Succulent meats marinated in spiced yogurt and roasted in a traditional clay oven (tandoor) for a smoky, charred perfection. From the classic Tandoori Chicken to juicy Seekh Kebabs and Paneer Tikka, every bite bursts with bold Indian flavors and vibrant aromas.";

    const brazil = document.createElement("div");
    const brazilHead = document.createElement("h1");
    const brazilPara = document.createElement("p");

    brazilHead.textContent = "Brazilian Churrasco";
    brazilPara.textContent = "A festive barbecue tradition where a variety of meats—like picanha, sausage, chicken, and ribs—are skewered and slow-roasted over open flames. Served rodízio-style, each cut is carved fresh at your table, offering a rich, smoky flavor and a true taste of Brazil’s lively grilling culture.";

    american.appendChild(americanHead);
    american.appendChild(americanPara);

    korean.appendChild(koreanHead);
    korean.appendChild(koreanPara);

    japan.appendChild(japanHead);
    japan.appendChild(japanPara);

    india.appendChild(indiaHead);
    india.appendChild(indiaPara);

    brazil.appendChild(brazilHead);
    brazil.appendChild(brazilPara)

    content.appendChild(american);
    content.appendChild(korean);
    content.appendChild(japan);
    content.appendChild(india);
    content.appendChild(brazil);
}