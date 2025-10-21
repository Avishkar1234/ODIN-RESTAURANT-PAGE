import "./style.css";

import { Home } from "./home.js";
import { About } from "./about.js"
import { Menu } from "./menu.js";

Home();

const HomeBtn = document.querySelector("#Home");
const AboutBtn = document.querySelector("#About");
const MenuBtn = document.querySelector("#Menu")

HomeBtn.addEventListener("click", Home)
AboutBtn.addEventListener("click", About)
MenuBtn.addEventListener("click", Menu)