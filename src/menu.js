import AmericaImg from './images/America.webp';
import koreanbbq from "./images/koreanBBQ.avif"
import JapanYakitori from "./images/Japanese.avif"
import Indian from "./images/Indian.jpg"
import Brazil from "./images/Brazilian.jpg"

export function Menu() {
    content.textContent = "";

    const american = document.createElement("div");
    const americanDescription = document.createElement("div");
    const americanHead = document.createElement("h1");
    const americanPara = document.createElement("p");

    const americanPrice = document.createElement("div")
    americanPrice.classList.add("price");
    americanPrice.textContent = "15$";
    
    const americanImgDiv = document.createElement("div");
    const americanImg = document.createElement("img");
    
    americanImg.src = AmericaImg;
    americanDescription.classList.add("description");
    american.classList.add("american")
    americanImgDiv.classList.add("ImgDiv")
    americanHead.textContent = "American BBQ"
    americanPara.textContent = "Slow-cooked to smoky perfection, our BBQ features tender brisket, juicy ribs, pulled pork, and grilled sausages, each infused with bold regional flavors. From tangy Carolina sauces to rich Texas smoke, it’s a true celebration of American barbecue tradition."
    
    americanDescription.appendChild(americanHead);
    americanDescription.appendChild(americanPara);
    americanImgDiv.appendChild(americanImg);
    
    american.appendChild(americanDescription);
    american.appendChild(americanPrice)
    american.appendChild(americanImgDiv);

    // KOREAN
    const korean = document.createElement("div");
    const koreanDescription = document.createElement("div")
    const koreanHead = document.createElement("h1")
    const koreanPara = document.createElement("p")

    koreanDescription.appendChild(koreanHead)
    koreanDescription.appendChild(koreanPara)

    const koreanPrice = document.createElement("div")
    koreanPrice.classList.add("price");
    koreanPrice.textContent = "15$";
    
    const koreanImgDiv = document.createElement("div");
    const koreanImg = document.createElement("img")
    koreanImgDiv.appendChild(koreanImg)
    
    koreanImg.src = koreanbbq;
    koreanDescription.classList.add("description");
    korean.classList.add("korean")
    koreanImgDiv.classList.add("ImgDiv")
    koreanHead.textContent = "Korean BBQ"
    koreanPara.textContent = "A sizzling tableside feast where marinated meats like bulgogi, galbi, and spicy pork are grilled to perfection. Served with fresh lettuce wraps, kimchi, and flavorful dipping sauces, it’s an interactive dining experience bursting with sweet, savory, and smoky Korean flavors."
    
    korean.appendChild(koreanDescription);
    korean.appendChild(koreanPrice)
    korean.appendChild(koreanImgDiv);

    // JAPAN
    const japan = document.createElement("div");
    const japanDescription = document.createElement("div")
    const japanHead = document.createElement("h1");
    const japanPara = document.createElement("p");
    
    japanDescription.appendChild(japanHead);
    japanDescription.appendChild(japanPara);

    const japanPrice = document.createElement("div")
    japanPrice.classList.add("price");
    japanPrice.textContent = "15$";
    
    const japanImgDiv = document.createElement("div");
    const japanImg = document.createElement("img");
    japanImgDiv.appendChild(japanImg)
    
    japanImg.src = JapanYakitori
    japanDescription.classList.add("description");
    japanImgDiv.classList.add("ImgDiv")
    japan.classList.add("japan")
    japanHead.textContent = "Japanese Yakitori";
    japanPara.textContent = "Tender skewers of bite-sized chicken, grilled over smoky charcoal and glazed with a sweet-savory tare sauce. Served with simple seasonings and fresh sides, Yakitori captures the essence of Japan’s street food — elegant, flavorful, and perfectly balanced."
    
    japan.appendChild(japanDescription)
    japan.appendChild(japanPrice)
    japan.appendChild(japanImgDiv)

    // INDIA
    const india = document.createElement("div");
    const indiaDescription = document.createElement("div")
    const indiaHead = document.createElement("h1");
    const indiaPara = document.createElement("p");

    indiaDescription.appendChild(indiaHead)
    indiaDescription.appendChild(indiaPara)

    const indiaPrice = document.createElement("div")
    indiaPrice.classList.add("price");
    indiaPrice.textContent = "15$";
    
    const indiaImgDiv = document.createElement("div");
    const indiaImg = document.createElement("img");
    indiaImgDiv.appendChild(indiaImg);
    
    indiaImg.src = Indian;
    indiaDescription.classList.add("description");
    india.classList.add("india");
    indiaImgDiv.classList.add("ImgDiv")
    indiaHead.textContent = "Indian Tandoori";
    indiaPara.textContent = "Succulent meats marinated in spiced yogurt and roasted in a traditional clay oven (tandoor) for a smoky, charred perfection. From the classic Tandoori Chicken to juicy Seekh Kebabs and Paneer Tikka, every bite bursts with bold Indian flavors and vibrant aromas.";
    
    india.appendChild(indiaDescription);
    india.appendChild(indiaPrice)
    india.appendChild(indiaImgDiv);

    // Brazil
    const brazil = document.createElement("div");
    const brazilDescription = document.createElement("div")
    const brazilHead = document.createElement("h1");
    const brazilPara = document.createElement("p");

    brazilDescription.appendChild(brazilHead)
    brazilDescription.appendChild(brazilPara)

    const brazilPrice = document.createElement("div")
    brazilPrice.classList.add("price");
    brazilPrice.textContent = "15$";
    
    const brazilImgDiv = document.createElement("div");
    const brazilImg = document.createElement("img")
    brazilImgDiv.appendChild(brazilImg)
    
    brazilImg.src = Brazil;
    brazilDescription.classList.add("description");
    brazil.classList.add("brazil")
    brazilImgDiv.classList.add("ImgDiv")
    brazilHead.textContent = "Brazilian Churrasco";
    brazilPara.textContent = "A festive barbecue tradition where a variety of meats—like picanha, sausage, chicken, and ribs—are skewered and slow-roasted over open flames. Served rodízio-style, each cut is carved fresh at your table, offering a rich, smoky flavor and a true taste of Brazil’s lively grilling culture.";
    
    brazil.appendChild(brazilDescription);
    brazil.appendChild(brazilPrice)
    brazil.appendChild(brazilImgDiv)

    const menuWrapper = document.createElement("div");
    menuWrapper.classList.add("menu-wrapper");

    // Append all menu items to the wrapper
    menuWrapper.appendChild(american);
    menuWrapper.appendChild(korean);
    menuWrapper.appendChild(japan);
    menuWrapper.appendChild(india);
    menuWrapper.appendChild(brazil);

    // Finally, append the wrapper to content
    content.appendChild(menuWrapper);
}