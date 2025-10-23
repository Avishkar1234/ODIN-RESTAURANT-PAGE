/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./node_modules/css-loader/dist/cjs.js!./src/style.css":
/*!*************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js!./src/style.css ***!
  \*************************************************************/
/***/ ((module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../node_modules/css-loader/dist/runtime/noSourceMaps.js */ \"./node_modules/css-loader/dist/runtime/noSourceMaps.js\");\n/* harmony import */ var _node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../node_modules/css-loader/dist/runtime/api.js */ \"./node_modules/css-loader/dist/runtime/api.js\");\n/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);\n// Imports\n\n\nvar ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()((_node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default()));\n___CSS_LOADER_EXPORT___.push([module.id, \"@import url(https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300..700;1,300..700&family=Edu+NSW+ACT+Cursive:wght@400..700&family=Great+Vibes&family=Roboto:ital,wght@0,100..900;1,100..900&display=swap);\"]);\n___CSS_LOADER_EXPORT___.push([module.id, \"@import url(https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300..700;1,300..700&family=Edu+NSW+ACT+Cursive:wght@400..700&family=Edu+NSW+ACT+Hand+Pre:wght@400..700&family=Great+Vibes&family=Roboto:ital,wght@0,100..900;1,100..900&display=swap);\"]);\n// Module\n___CSS_LOADER_EXPORT___.push([module.id, `* {\n    margin: 0;\n    padding: 0;\n    box-sizing: border-box;\n}\n\nbody {\n    background-color: #1C1C1C;\n    font-family: 'Roboto', sans-serif;\n    color: #fff;\n    display: flex;\n    flex-direction: column;\n    align-items: center;\n    justify-content: flex-start;\n    min-height: 100vh;\n    padding: 20px;\n}\n\n.home-wrapper, .menu-wrapper, .about-wrapper {\n    display: flex;\n    flex-direction: column;\n    align-items: center;\n    width: 90%;\n    max-width: 900px;\n    margin: 20px 0;\n    gap: 10px;\n}\n\n.home-heading, .home-description, .home-hours, .home-address {\n    background-color: #C0392B;\n    padding: 20px;\n    border-radius: 10px;\n    box-shadow: 0 6px 15px rgba(0, 0, 0, 0.5);\n    width: 100%;\n}\n\nh1, h2 {\n    font-family: 'Edu NSW ACT Cursive', cursive;\n    font-weight: 700;\n    margin-bottom: 10px;\n}\n\np {\n    font-size: 1rem;\n    line-height: 1.6;\n    text-align: left;\n}\n\nul {\n    list-style: none;\n    text-align: left;\n    padding-left: 20px;\n}\n\nli {\n    margin: 5px 0;\n}\n\nnav button {\n    background-color: #C0392B;\n    color: #fff;\n    border: none;\n    padding: 10px 20px;\n    margin: 5px;\n    font-size: 1rem;\n    border-radius: 5px;\n    cursor: pointer;\n    transition: all 0.2s ease-in-out;\n}\n\nnav button:hover {\n    background-color: #E74C3C;\n    transform: scale(1.05);\n}\n\n.american, .korean, .japan, .india, .brazil {\n    display: flex;\n    max-width: 1200px;\n    width: 90vw;\n    padding: 0;\n    margin-bottom: 30px;\n    gap: 20px;\n    height: 250px;\n    box-sizing: border-box;\n}\n\n.american .description,\n.korean .description,\n.japan .description,\n.india .description,\n.brazil .description,\n.american .price,\n.korean .price,\n.japan .price,\n.india .price,\n.brazil .price,\n.ImgDiv {\n    flex: 1;\n    display: flex;\n    flex-direction: column;\n    align-items: center;\n    justify-content: center;\n    border-radius: 15px;\n    border: 2px solid #000;\n    padding: 20px;\n    box-sizing: border-box;\n    height: 100%;\n}\n\n.american .description, .korean .description, .japan .description, .india .description, .brazil .description {\n    background-color: #C0392B;\n    color: #fff;\n    text-align: center;\n}\n\n.american .price, .korean .price, .japan .price, .india .price, .brazil .price {\n    background-color: rgb(255, 72, 0);\n    color: #000;\n    font-size: 2rem;\n    font-weight: 600;\n    text-align: center;\n}\n\n.price:hover{\n    background-color: #ff2600de;\n}\n\n.ImgDiv {\n    padding: 0 !important;\n    overflow: hidden;\n    background-color: #000;\n}\n\n.ImgDiv img {\n    width: 100%;\n    height: 100%;\n    object-fit: cover;\n    border-radius: 13px;\n}\n\n#about-section,\n#contact-section {\n    background-color: #C0392B;\n    height: 40vh;\n    width: 80vw;\n    margin: 10px;\n    border-radius: 10px;\n}\n\na {\n    font-size: 1.2rem;\n    text-decoration: none;\n    font-family: cursive;\n    color: #0e086b;\n}\n\na:hover {\n    color: rgb(255, 96, 5);\n}\n\n@media (max-width: 768px) {\n    .american, .korean, .japan, .india, .brazil {\n        flex-direction: column;\n        height: auto;\n    }\n\n    .description, .price, .ImgDiv {\n        width: 100%;\n        margin-bottom: 10px;\n        height: auto;\n    }\n\n    .ImgDiv img {\n        width: 90%;\n        height: auto;\n    }\n}\n`, \"\"]);\n// Exports\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);\n\n\n//# sourceURL=webpack://odin-restaurant-page/./src/style.css?./node_modules/css-loader/dist/cjs.js\n}");

/***/ }),

/***/ "./node_modules/css-loader/dist/runtime/api.js":
/*!*****************************************************!*\
  !*** ./node_modules/css-loader/dist/runtime/api.js ***!
  \*****************************************************/
/***/ ((module) => {

eval("{\n\n/*\n  MIT License http://www.opensource.org/licenses/mit-license.php\n  Author Tobias Koppers @sokra\n*/\nmodule.exports = function (cssWithMappingToString) {\n  var list = [];\n\n  // return the list of modules as css string\n  list.toString = function toString() {\n    return this.map(function (item) {\n      var content = \"\";\n      var needLayer = typeof item[5] !== \"undefined\";\n      if (item[4]) {\n        content += \"@supports (\".concat(item[4], \") {\");\n      }\n      if (item[2]) {\n        content += \"@media \".concat(item[2], \" {\");\n      }\n      if (needLayer) {\n        content += \"@layer\".concat(item[5].length > 0 ? \" \".concat(item[5]) : \"\", \" {\");\n      }\n      content += cssWithMappingToString(item);\n      if (needLayer) {\n        content += \"}\";\n      }\n      if (item[2]) {\n        content += \"}\";\n      }\n      if (item[4]) {\n        content += \"}\";\n      }\n      return content;\n    }).join(\"\");\n  };\n\n  // import a list of modules into the list\n  list.i = function i(modules, media, dedupe, supports, layer) {\n    if (typeof modules === \"string\") {\n      modules = [[null, modules, undefined]];\n    }\n    var alreadyImportedModules = {};\n    if (dedupe) {\n      for (var k = 0; k < this.length; k++) {\n        var id = this[k][0];\n        if (id != null) {\n          alreadyImportedModules[id] = true;\n        }\n      }\n    }\n    for (var _k = 0; _k < modules.length; _k++) {\n      var item = [].concat(modules[_k]);\n      if (dedupe && alreadyImportedModules[item[0]]) {\n        continue;\n      }\n      if (typeof layer !== \"undefined\") {\n        if (typeof item[5] === \"undefined\") {\n          item[5] = layer;\n        } else {\n          item[1] = \"@layer\".concat(item[5].length > 0 ? \" \".concat(item[5]) : \"\", \" {\").concat(item[1], \"}\");\n          item[5] = layer;\n        }\n      }\n      if (media) {\n        if (!item[2]) {\n          item[2] = media;\n        } else {\n          item[1] = \"@media \".concat(item[2], \" {\").concat(item[1], \"}\");\n          item[2] = media;\n        }\n      }\n      if (supports) {\n        if (!item[4]) {\n          item[4] = \"\".concat(supports);\n        } else {\n          item[1] = \"@supports (\".concat(item[4], \") {\").concat(item[1], \"}\");\n          item[4] = supports;\n        }\n      }\n      list.push(item);\n    }\n  };\n  return list;\n};\n\n//# sourceURL=webpack://odin-restaurant-page/./node_modules/css-loader/dist/runtime/api.js?\n}");

/***/ }),

/***/ "./node_modules/css-loader/dist/runtime/noSourceMaps.js":
/*!**************************************************************!*\
  !*** ./node_modules/css-loader/dist/runtime/noSourceMaps.js ***!
  \**************************************************************/
/***/ ((module) => {

eval("{\n\nmodule.exports = function (i) {\n  return i[1];\n};\n\n//# sourceURL=webpack://odin-restaurant-page/./node_modules/css-loader/dist/runtime/noSourceMaps.js?\n}");

/***/ }),

/***/ "./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js":
/*!****************************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js ***!
  \****************************************************************************/
/***/ ((module) => {

eval("{\n\nvar stylesInDOM = [];\nfunction getIndexByIdentifier(identifier) {\n  var result = -1;\n  for (var i = 0; i < stylesInDOM.length; i++) {\n    if (stylesInDOM[i].identifier === identifier) {\n      result = i;\n      break;\n    }\n  }\n  return result;\n}\nfunction modulesToDom(list, options) {\n  var idCountMap = {};\n  var identifiers = [];\n  for (var i = 0; i < list.length; i++) {\n    var item = list[i];\n    var id = options.base ? item[0] + options.base : item[0];\n    var count = idCountMap[id] || 0;\n    var identifier = \"\".concat(id, \" \").concat(count);\n    idCountMap[id] = count + 1;\n    var indexByIdentifier = getIndexByIdentifier(identifier);\n    var obj = {\n      css: item[1],\n      media: item[2],\n      sourceMap: item[3],\n      supports: item[4],\n      layer: item[5]\n    };\n    if (indexByIdentifier !== -1) {\n      stylesInDOM[indexByIdentifier].references++;\n      stylesInDOM[indexByIdentifier].updater(obj);\n    } else {\n      var updater = addElementStyle(obj, options);\n      options.byIndex = i;\n      stylesInDOM.splice(i, 0, {\n        identifier: identifier,\n        updater: updater,\n        references: 1\n      });\n    }\n    identifiers.push(identifier);\n  }\n  return identifiers;\n}\nfunction addElementStyle(obj, options) {\n  var api = options.domAPI(options);\n  api.update(obj);\n  var updater = function updater(newObj) {\n    if (newObj) {\n      if (newObj.css === obj.css && newObj.media === obj.media && newObj.sourceMap === obj.sourceMap && newObj.supports === obj.supports && newObj.layer === obj.layer) {\n        return;\n      }\n      api.update(obj = newObj);\n    } else {\n      api.remove();\n    }\n  };\n  return updater;\n}\nmodule.exports = function (list, options) {\n  options = options || {};\n  list = list || [];\n  var lastIdentifiers = modulesToDom(list, options);\n  return function update(newList) {\n    newList = newList || [];\n    for (var i = 0; i < lastIdentifiers.length; i++) {\n      var identifier = lastIdentifiers[i];\n      var index = getIndexByIdentifier(identifier);\n      stylesInDOM[index].references--;\n    }\n    var newLastIdentifiers = modulesToDom(newList, options);\n    for (var _i = 0; _i < lastIdentifiers.length; _i++) {\n      var _identifier = lastIdentifiers[_i];\n      var _index = getIndexByIdentifier(_identifier);\n      if (stylesInDOM[_index].references === 0) {\n        stylesInDOM[_index].updater();\n        stylesInDOM.splice(_index, 1);\n      }\n    }\n    lastIdentifiers = newLastIdentifiers;\n  };\n};\n\n//# sourceURL=webpack://odin-restaurant-page/./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js?\n}");

/***/ }),

/***/ "./node_modules/style-loader/dist/runtime/insertBySelector.js":
/*!********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/insertBySelector.js ***!
  \********************************************************************/
/***/ ((module) => {

eval("{\n\nvar memo = {};\n\n/* istanbul ignore next  */\nfunction getTarget(target) {\n  if (typeof memo[target] === \"undefined\") {\n    var styleTarget = document.querySelector(target);\n\n    // Special case to return head of iframe instead of iframe itself\n    if (window.HTMLIFrameElement && styleTarget instanceof window.HTMLIFrameElement) {\n      try {\n        // This will throw an exception if access to iframe is blocked\n        // due to cross-origin restrictions\n        styleTarget = styleTarget.contentDocument.head;\n      } catch (e) {\n        // istanbul ignore next\n        styleTarget = null;\n      }\n    }\n    memo[target] = styleTarget;\n  }\n  return memo[target];\n}\n\n/* istanbul ignore next  */\nfunction insertBySelector(insert, style) {\n  var target = getTarget(insert);\n  if (!target) {\n    throw new Error(\"Couldn't find a style target. This probably means that the value for the 'insert' parameter is invalid.\");\n  }\n  target.appendChild(style);\n}\nmodule.exports = insertBySelector;\n\n//# sourceURL=webpack://odin-restaurant-page/./node_modules/style-loader/dist/runtime/insertBySelector.js?\n}");

/***/ }),

/***/ "./node_modules/style-loader/dist/runtime/insertStyleElement.js":
/*!**********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/insertStyleElement.js ***!
  \**********************************************************************/
/***/ ((module) => {

eval("{\n\n/* istanbul ignore next  */\nfunction insertStyleElement(options) {\n  var element = document.createElement(\"style\");\n  options.setAttributes(element, options.attributes);\n  options.insert(element, options.options);\n  return element;\n}\nmodule.exports = insertStyleElement;\n\n//# sourceURL=webpack://odin-restaurant-page/./node_modules/style-loader/dist/runtime/insertStyleElement.js?\n}");

/***/ }),

/***/ "./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js":
/*!**********************************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js ***!
  \**********************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

eval("{\n\n/* istanbul ignore next  */\nfunction setAttributesWithoutAttributes(styleElement) {\n  var nonce =  true ? __webpack_require__.nc : 0;\n  if (nonce) {\n    styleElement.setAttribute(\"nonce\", nonce);\n  }\n}\nmodule.exports = setAttributesWithoutAttributes;\n\n//# sourceURL=webpack://odin-restaurant-page/./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js?\n}");

/***/ }),

/***/ "./node_modules/style-loader/dist/runtime/styleDomAPI.js":
/*!***************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/styleDomAPI.js ***!
  \***************************************************************/
/***/ ((module) => {

eval("{\n\n/* istanbul ignore next  */\nfunction apply(styleElement, options, obj) {\n  var css = \"\";\n  if (obj.supports) {\n    css += \"@supports (\".concat(obj.supports, \") {\");\n  }\n  if (obj.media) {\n    css += \"@media \".concat(obj.media, \" {\");\n  }\n  var needLayer = typeof obj.layer !== \"undefined\";\n  if (needLayer) {\n    css += \"@layer\".concat(obj.layer.length > 0 ? \" \".concat(obj.layer) : \"\", \" {\");\n  }\n  css += obj.css;\n  if (needLayer) {\n    css += \"}\";\n  }\n  if (obj.media) {\n    css += \"}\";\n  }\n  if (obj.supports) {\n    css += \"}\";\n  }\n  var sourceMap = obj.sourceMap;\n  if (sourceMap && typeof btoa !== \"undefined\") {\n    css += \"\\n/*# sourceMappingURL=data:application/json;base64,\".concat(btoa(unescape(encodeURIComponent(JSON.stringify(sourceMap)))), \" */\");\n  }\n\n  // For old IE\n  /* istanbul ignore if  */\n  options.styleTagTransform(css, styleElement, options.options);\n}\nfunction removeStyleElement(styleElement) {\n  // istanbul ignore if\n  if (styleElement.parentNode === null) {\n    return false;\n  }\n  styleElement.parentNode.removeChild(styleElement);\n}\n\n/* istanbul ignore next  */\nfunction domAPI(options) {\n  if (typeof document === \"undefined\") {\n    return {\n      update: function update() {},\n      remove: function remove() {}\n    };\n  }\n  var styleElement = options.insertStyleElement(options);\n  return {\n    update: function update(obj) {\n      apply(styleElement, options, obj);\n    },\n    remove: function remove() {\n      removeStyleElement(styleElement);\n    }\n  };\n}\nmodule.exports = domAPI;\n\n//# sourceURL=webpack://odin-restaurant-page/./node_modules/style-loader/dist/runtime/styleDomAPI.js?\n}");

/***/ }),

/***/ "./node_modules/style-loader/dist/runtime/styleTagTransform.js":
/*!*********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/styleTagTransform.js ***!
  \*********************************************************************/
/***/ ((module) => {

eval("{\n\n/* istanbul ignore next  */\nfunction styleTagTransform(css, styleElement) {\n  if (styleElement.styleSheet) {\n    styleElement.styleSheet.cssText = css;\n  } else {\n    while (styleElement.firstChild) {\n      styleElement.removeChild(styleElement.firstChild);\n    }\n    styleElement.appendChild(document.createTextNode(css));\n  }\n}\nmodule.exports = styleTagTransform;\n\n//# sourceURL=webpack://odin-restaurant-page/./node_modules/style-loader/dist/runtime/styleTagTransform.js?\n}");

/***/ }),

/***/ "./src/about.js":
/*!**********************!*\
  !*** ./src/about.js ***!
  \**********************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   About: () => (/* binding */ About)\n/* harmony export */ });\nfunction About() {\n    const content = document.querySelector(\"#content\");\n    content.innerHTML = \"\"; // Clear existing content\n\n    // --- About Section ---\n    const aboutSection = document.createElement(\"div\");\n    aboutSection.id = \"about-section\";\n    aboutSection.innerHTML = `\n        <h1>About Us</h1>\n        <p>\n            At <strong>Carnivore Palace</strong>, we celebrate the art of barbecue from every corner of the globe. \n            Our mission is simple — to bring meat lovers an unforgettable culinary journey through fire-cooked flavors. \n            From the smoky, slow-cooked briskets of Texas to Brazil’s sizzling churrasco, the rich, aromatic tandoor of India, \n            and the savory Mediterranean kebabs, every dish is crafted to honor its regional heritage.\n        </p>\n        <p>\n            We believe that great barbecue is more than just a meal — it’s a shared experience, a tradition, \n            and a celebration of bold, authentic flavors. Whether you’re a casual diner or a devoted carnivore, \n            Carnivore Palace promises a feast that excites the senses and satisfies the soul.\n        </p>\n        <p>\n            Our team combines decades of international culinary expertise with a passion for genuine hospitality. \n            We work closely with local farmers and global spice traders to ensure every ingredient meets the highest standards of freshness and authenticity.\n        </p>\n    `;\n\n    // --- Contact Section ---\n    const contact = document.createElement(\"div\");\n    contact.id = \"contact-section\";\n    contact.innerHTML = `\n        <h2>Contact Us</h2>\n        <p>We’d love to hear from you — whether it’s feedback, reservations, or catering inquiries!</p>\n        <ul>\n            <li><strong>General Manager:</strong> Sarah Mitchell — <a href=\"mailto:sarah@carnivorepalace.com\">sarah@carnivorepalace.com</a> — +1 (212) 555-8042</li>\n            <li><strong>Head Chef:</strong> Rafael Costa — <a href=\"mailto:rafael@carnivorepalace.com\">rafael@carnivorepalace.com</a> — +1 (212) 555-8043</li>\n            <li><strong>Guest Relations:</strong> Daniel Lee — <a href=\"mailto:daniel@carnivorepalace.com\">daniel@carnivorepalace.com</a> — +1 (212) 555-8044</li>\n        </ul>\n    `;\n\n    // --- Append to content ---\n    content.appendChild(aboutSection);\n    content.appendChild(contact);\n}\n\n\n//# sourceURL=webpack://odin-restaurant-page/./src/about.js?\n}");

/***/ }),

/***/ "./src/home.js":
/*!*********************!*\
  !*** ./src/home.js ***!
  \*********************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   Home: () => (/* binding */ Home)\n/* harmony export */ });\nfunction Home() {\n    const content = document.querySelector(\"#content\");\n    content.textContent = \"\";\n\n    // Main wrapper for the Home page\n    const homeWrapper = document.createElement(\"div\");\n    homeWrapper.classList.add(\"home-wrapper\");\n\n    // Heading section\n    const headingSection = document.createElement(\"div\");\n    headingSection.classList.add(\"home-heading\");\n    const heading = document.createElement(\"h1\");\n    heading.textContent = \"Carnivore Palace\";\n    headingSection.appendChild(heading);\n\n    // Description section\n    const descriptionSection = document.createElement(\"div\");\n    descriptionSection.classList.add(\"home-description\");\n    descriptionSection.innerHTML = `\n        <h2>Description</h2>\n        <p>The Carnivore Palace is a global grillhouse celebrating the world’s finest barbecue traditions under one roof. From the smoky briskets of Texas to Brazil’s sizzling churrasco, the spicy Indian tandoor, and the Mediterranean kebabs, every platter is a journey through authentic fire-cooked flavors. Each dish honors its regional heritage — slow-cooked, grilled, or flame-roasted to perfection — creating a true feast for meat lovers who crave bold, global barbecue experiences.</p>\n    `;\n\n    // Opening hours section\n    const hoursSection = document.createElement(\"div\");\n    hoursSection.classList.add(\"home-hours\");\n    hoursSection.innerHTML = `\n        <h2>Opening Hours</h2>\n        <ul>\n            <li><strong>Monday - Thursday:</strong> 11:00 AM - 10:00 PM</li>\n            <li><strong>Friday - Saturday:</strong> 11:00 AM - 11:00 PM</li>\n            <li><strong>Sunday:</strong> 11:00 AM - 9:00 PM</li>\n        </ul>\n    `;\n\n    // Address section\n    const addressSection = document.createElement(\"div\");\n    addressSection.classList.add(\"home-address\");\n    addressSection.innerHTML = `\n        <h2>Address</h2>\n        <p>The Carnivore Palace — 123 Ember Lane, Suite A, New York, NY 10013</p>\n        <p>The Carnivore Palace — 420 Pitmaster Row, River North, Chicago, IL 60654</p>\n        <p>The Carnivore Palace — 88 Sear Street, West Hollywood, CA 90046</p>\n    `;\n\n    // Append all sections to the wrapper\n    homeWrapper.appendChild(headingSection);\n    homeWrapper.appendChild(descriptionSection);\n    homeWrapper.appendChild(hoursSection);\n    homeWrapper.appendChild(addressSection);\n\n    // Append wrapper to content\n    content.appendChild(homeWrapper);\n}\n\n\n//# sourceURL=webpack://odin-restaurant-page/./src/home.js?\n}");

/***/ }),

/***/ "./src/images/America.webp":
/*!*********************************!*\
  !*** ./src/images/America.webp ***!
  \*********************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

eval("{module.exports = __webpack_require__.p + \"a2e874241c1efc37138b.webp\";\n\n//# sourceURL=webpack://odin-restaurant-page/./src/images/America.webp?\n}");

/***/ }),

/***/ "./src/images/Brazilian.jpg":
/*!**********************************!*\
  !*** ./src/images/Brazilian.jpg ***!
  \**********************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

eval("{module.exports = __webpack_require__.p + \"9906cb48677a34ba8f1f.jpg\";\n\n//# sourceURL=webpack://odin-restaurant-page/./src/images/Brazilian.jpg?\n}");

/***/ }),

/***/ "./src/images/Indian.jpg":
/*!*******************************!*\
  !*** ./src/images/Indian.jpg ***!
  \*******************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

eval("{module.exports = __webpack_require__.p + \"77628071a2a928f2d64f.jpg\";\n\n//# sourceURL=webpack://odin-restaurant-page/./src/images/Indian.jpg?\n}");

/***/ }),

/***/ "./src/images/Japanese.avif":
/*!**********************************!*\
  !*** ./src/images/Japanese.avif ***!
  \**********************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

eval("{module.exports = __webpack_require__.p + \"e169da0d21ec9aec82f0.avif\";\n\n//# sourceURL=webpack://odin-restaurant-page/./src/images/Japanese.avif?\n}");

/***/ }),

/***/ "./src/images/koreanBBQ.avif":
/*!***********************************!*\
  !*** ./src/images/koreanBBQ.avif ***!
  \***********************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

eval("{module.exports = __webpack_require__.p + \"e1a3b900875d9d4d049b.avif\";\n\n//# sourceURL=webpack://odin-restaurant-page/./src/images/koreanBBQ.avif?\n}");

/***/ }),

/***/ "./src/index.js":
/*!**********************!*\
  !*** ./src/index.js ***!
  \**********************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _style_css__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./style.css */ \"./src/style.css\");\n/* harmony import */ var _home_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./home.js */ \"./src/home.js\");\n/* harmony import */ var _about_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./about.js */ \"./src/about.js\");\n/* harmony import */ var _menu_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./menu.js */ \"./src/menu.js\");\n\n\n\n\n\n\n(0,_home_js__WEBPACK_IMPORTED_MODULE_1__.Home)();\n\nconst HomeBtn = document.querySelector(\"#Home\");\nconst AboutBtn = document.querySelector(\"#About\");\nconst MenuBtn = document.querySelector(\"#Menu\")\n\nHomeBtn.addEventListener(\"click\", _home_js__WEBPACK_IMPORTED_MODULE_1__.Home)\nAboutBtn.addEventListener(\"click\", _about_js__WEBPACK_IMPORTED_MODULE_2__.About)\nMenuBtn.addEventListener(\"click\", _menu_js__WEBPACK_IMPORTED_MODULE_3__.Menu)\n\n//# sourceURL=webpack://odin-restaurant-page/./src/index.js?\n}");

/***/ }),

/***/ "./src/menu.js":
/*!*********************!*\
  !*** ./src/menu.js ***!
  \*********************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   Menu: () => (/* binding */ Menu)\n/* harmony export */ });\n/* harmony import */ var _images_America_webp__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./images/America.webp */ \"./src/images/America.webp\");\n/* harmony import */ var _images_koreanBBQ_avif__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./images/koreanBBQ.avif */ \"./src/images/koreanBBQ.avif\");\n/* harmony import */ var _images_Japanese_avif__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./images/Japanese.avif */ \"./src/images/Japanese.avif\");\n/* harmony import */ var _images_Indian_jpg__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./images/Indian.jpg */ \"./src/images/Indian.jpg\");\n/* harmony import */ var _images_Brazilian_jpg__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./images/Brazilian.jpg */ \"./src/images/Brazilian.jpg\");\n\n\n\n\n\n\nfunction Menu() {\n    content.textContent = \"\";\n\n    const american = document.createElement(\"div\");\n    const americanDescription = document.createElement(\"div\");\n    const americanHead = document.createElement(\"h1\");\n    const americanPara = document.createElement(\"p\");\n\n    const americanPrice = document.createElement(\"div\")\n    americanPrice.classList.add(\"price\");\n    americanPrice.textContent = \"15$\";\n    \n    const americanImgDiv = document.createElement(\"div\");\n    const americanImg = document.createElement(\"img\");\n    \n    americanImg.src = _images_America_webp__WEBPACK_IMPORTED_MODULE_0__;\n    americanDescription.classList.add(\"description\");\n    american.classList.add(\"american\")\n    americanImgDiv.classList.add(\"ImgDiv\")\n    americanHead.textContent = \"American BBQ\"\n    americanPara.textContent = \"Slow-cooked to smoky perfection, our BBQ features tender brisket, juicy ribs, pulled pork, and grilled sausages, each infused with bold regional flavors. From tangy Carolina sauces to rich Texas smoke, it’s a true celebration of American barbecue tradition.\"\n    \n    americanDescription.appendChild(americanHead);\n    americanDescription.appendChild(americanPara);\n    americanImgDiv.appendChild(americanImg);\n    \n    american.appendChild(americanDescription);\n    american.appendChild(americanPrice)\n    american.appendChild(americanImgDiv);\n\n    // KOREAN\n    const korean = document.createElement(\"div\");\n    const koreanDescription = document.createElement(\"div\")\n    const koreanHead = document.createElement(\"h1\")\n    const koreanPara = document.createElement(\"p\")\n\n    koreanDescription.appendChild(koreanHead)\n    koreanDescription.appendChild(koreanPara)\n\n    const koreanPrice = document.createElement(\"div\")\n    koreanPrice.classList.add(\"price\");\n    koreanPrice.textContent = \"15$\";\n    \n    const koreanImgDiv = document.createElement(\"div\");\n    const koreanImg = document.createElement(\"img\")\n    koreanImgDiv.appendChild(koreanImg)\n    \n    koreanImg.src = _images_koreanBBQ_avif__WEBPACK_IMPORTED_MODULE_1__;\n    koreanDescription.classList.add(\"description\");\n    korean.classList.add(\"korean\")\n    koreanImgDiv.classList.add(\"ImgDiv\")\n    koreanHead.textContent = \"Korean BBQ\"\n    koreanPara.textContent = \"A sizzling tableside feast where marinated meats like bulgogi, galbi, and spicy pork are grilled to perfection. Served with fresh lettuce wraps, kimchi, and flavorful dipping sauces, it’s an interactive dining experience bursting with sweet, savory, and smoky Korean flavors.\"\n    \n    korean.appendChild(koreanDescription);\n    korean.appendChild(koreanPrice)\n    korean.appendChild(koreanImgDiv);\n\n    // JAPAN\n    const japan = document.createElement(\"div\");\n    const japanDescription = document.createElement(\"div\")\n    const japanHead = document.createElement(\"h1\");\n    const japanPara = document.createElement(\"p\");\n    \n    japanDescription.appendChild(japanHead);\n    japanDescription.appendChild(japanPara);\n\n    const japanPrice = document.createElement(\"div\")\n    japanPrice.classList.add(\"price\");\n    japanPrice.textContent = \"15$\";\n    \n    const japanImgDiv = document.createElement(\"div\");\n    const japanImg = document.createElement(\"img\");\n    japanImgDiv.appendChild(japanImg)\n    \n    japanImg.src = _images_Japanese_avif__WEBPACK_IMPORTED_MODULE_2__\n    japanDescription.classList.add(\"description\");\n    japanImgDiv.classList.add(\"ImgDiv\")\n    japan.classList.add(\"japan\")\n    japanHead.textContent = \"Japanese Yakitori\";\n    japanPara.textContent = \"Tender skewers of bite-sized chicken, grilled over smoky charcoal and glazed with a sweet-savory tare sauce. Served with simple seasonings and fresh sides, Yakitori captures the essence of Japan’s street food — elegant, flavorful, and perfectly balanced.\"\n    \n    japan.appendChild(japanDescription)\n    japan.appendChild(japanPrice)\n    japan.appendChild(japanImgDiv)\n\n    // INDIA\n    const india = document.createElement(\"div\");\n    const indiaDescription = document.createElement(\"div\")\n    const indiaHead = document.createElement(\"h1\");\n    const indiaPara = document.createElement(\"p\");\n\n    indiaDescription.appendChild(indiaHead)\n    indiaDescription.appendChild(indiaPara)\n\n    const indiaPrice = document.createElement(\"div\")\n    indiaPrice.classList.add(\"price\");\n    indiaPrice.textContent = \"15$\";\n    \n    const indiaImgDiv = document.createElement(\"div\");\n    const indiaImg = document.createElement(\"img\");\n    indiaImgDiv.appendChild(indiaImg);\n    \n    indiaImg.src = _images_Indian_jpg__WEBPACK_IMPORTED_MODULE_3__;\n    indiaDescription.classList.add(\"description\");\n    india.classList.add(\"india\");\n    indiaImgDiv.classList.add(\"ImgDiv\")\n    indiaHead.textContent = \"Indian Tandoori\";\n    indiaPara.textContent = \"Succulent meats marinated in spiced yogurt and roasted in a traditional clay oven (tandoor) for a smoky, charred perfection. From the classic Tandoori Chicken to juicy Seekh Kebabs and Paneer Tikka, every bite bursts with bold Indian flavors and vibrant aromas.\";\n    \n    india.appendChild(indiaDescription);\n    india.appendChild(indiaPrice)\n    india.appendChild(indiaImgDiv);\n\n    // Brazil\n    const brazil = document.createElement(\"div\");\n    const brazilDescription = document.createElement(\"div\")\n    const brazilHead = document.createElement(\"h1\");\n    const brazilPara = document.createElement(\"p\");\n\n    brazilDescription.appendChild(brazilHead)\n    brazilDescription.appendChild(brazilPara)\n\n    const brazilPrice = document.createElement(\"div\")\n    brazilPrice.classList.add(\"price\");\n    brazilPrice.textContent = \"15$\";\n    \n    const brazilImgDiv = document.createElement(\"div\");\n    const brazilImg = document.createElement(\"img\")\n    brazilImgDiv.appendChild(brazilImg)\n    \n    brazilImg.src = _images_Brazilian_jpg__WEBPACK_IMPORTED_MODULE_4__;\n    brazilDescription.classList.add(\"description\");\n    brazil.classList.add(\"brazil\")\n    brazilImgDiv.classList.add(\"ImgDiv\")\n    brazilHead.textContent = \"Brazilian Churrasco\";\n    brazilPara.textContent = \"A festive barbecue tradition where a variety of meats—like picanha, sausage, chicken, and ribs—are skewered and slow-roasted over open flames. Served rodízio-style, each cut is carved fresh at your table, offering a rich, smoky flavor and a true taste of Brazil’s lively grilling culture.\";\n    \n    brazil.appendChild(brazilDescription);\n    brazil.appendChild(brazilPrice)\n    brazil.appendChild(brazilImgDiv)\n\n    const menuWrapper = document.createElement(\"div\");\n    menuWrapper.classList.add(\"menu-wrapper\");\n\n    // Append all menu items to the wrapper\n    menuWrapper.appendChild(american);\n    menuWrapper.appendChild(korean);\n    menuWrapper.appendChild(japan);\n    menuWrapper.appendChild(india);\n    menuWrapper.appendChild(brazil);\n\n    // Finally, append the wrapper to content\n    content.appendChild(menuWrapper);\n}\n\n//# sourceURL=webpack://odin-restaurant-page/./src/menu.js?\n}");

/***/ }),

/***/ "./src/style.css":
/*!***********************!*\
  !*** ./src/style.css ***!
  \***********************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js */ \"./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/styleDomAPI.js */ \"./node_modules/style-loader/dist/runtime/styleDomAPI.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/insertBySelector.js */ \"./node_modules/style-loader/dist/runtime/insertBySelector.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js */ \"./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/insertStyleElement.js */ \"./node_modules/style-loader/dist/runtime/insertStyleElement.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/styleTagTransform.js */ \"./node_modules/style-loader/dist/runtime/styleTagTransform.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__);\n/* harmony import */ var _node_modules_css_loader_dist_cjs_js_style_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../node_modules/css-loader/dist/cjs.js!./style.css */ \"./node_modules/css-loader/dist/cjs.js!./src/style.css\");\n\n      \n      \n      \n      \n      \n      \n      \n      \n      \n\nvar options = {};\n\noptions.styleTagTransform = (_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default());\noptions.setAttributes = (_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default());\noptions.insert = _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default().bind(null, \"head\");\noptions.domAPI = (_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default());\noptions.insertStyleElement = (_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default());\n\nvar update = _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()(_node_modules_css_loader_dist_cjs_js_style_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"], options);\n\n\n\n\n       /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (_node_modules_css_loader_dist_cjs_js_style_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"] && _node_modules_css_loader_dist_cjs_js_style_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"].locals ? _node_modules_css_loader_dist_cjs_js_style_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"].locals : undefined);\n\n\n//# sourceURL=webpack://odin-restaurant-page/./src/style.css?\n}");

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			id: moduleId,
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/compat get default export */
/******/ 	(() => {
/******/ 		// getDefaultExport function for compatibility with non-harmony modules
/******/ 		__webpack_require__.n = (module) => {
/******/ 			var getter = module && module.__esModule ?
/******/ 				() => (module['default']) :
/******/ 				() => (module);
/******/ 			__webpack_require__.d(getter, { a: getter });
/******/ 			return getter;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/global */
/******/ 	(() => {
/******/ 		__webpack_require__.g = (function() {
/******/ 			if (typeof globalThis === 'object') return globalThis;
/******/ 			try {
/******/ 				return this || new Function('return this')();
/******/ 			} catch (e) {
/******/ 				if (typeof window === 'object') return window;
/******/ 			}
/******/ 		})();
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/publicPath */
/******/ 	(() => {
/******/ 		var scriptUrl;
/******/ 		if (__webpack_require__.g.importScripts) scriptUrl = __webpack_require__.g.location + "";
/******/ 		var document = __webpack_require__.g.document;
/******/ 		if (!scriptUrl && document) {
/******/ 			if (document.currentScript && document.currentScript.tagName.toUpperCase() === 'SCRIPT')
/******/ 				scriptUrl = document.currentScript.src;
/******/ 			if (!scriptUrl) {
/******/ 				var scripts = document.getElementsByTagName("script");
/******/ 				if(scripts.length) {
/******/ 					var i = scripts.length - 1;
/******/ 					while (i > -1 && (!scriptUrl || !/^http(s?):/.test(scriptUrl))) scriptUrl = scripts[i--].src;
/******/ 				}
/******/ 			}
/******/ 		}
/******/ 		// When supporting browsers where an automatic publicPath is not supported you must specify an output.publicPath manually via configuration
/******/ 		// or pass an empty string ("") and set the __webpack_public_path__ variable from your code to use your own logic.
/******/ 		if (!scriptUrl) throw new Error("Automatic publicPath is not supported in this browser");
/******/ 		scriptUrl = scriptUrl.replace(/^blob:/, "").replace(/#.*$/, "").replace(/\?.*$/, "").replace(/\/[^\/]+$/, "/");
/******/ 		__webpack_require__.p = scriptUrl;
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/nonce */
/******/ 	(() => {
/******/ 		__webpack_require__.nc = undefined;
/******/ 	})();
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	var __webpack_exports__ = __webpack_require__("./src/index.js");
/******/ 	
/******/ })()
;