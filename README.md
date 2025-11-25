## **📌 Repo Description**

A small JavaScript-based tool that lets you dynamically customize a frontend profile card — everything from name, role, and description to colors, spacing, borders, and even the profile image. All updates happen instantly in the browser through simple prompt inputs.

---

# **README.md**

# Frontend Customizer

This project is a simple browser-based tool that lets you tweak a profile card in real-time using JavaScript. You can change text, colors, spacing, borders, and even the profile image — all through built-in prompt dialogs. It’s lightweight, beginner-friendly, and great for experimenting with DOM manipulation.

---

## 🚀 Features

* Show or hide the card
* Update **name**, **role**, and **description**
* Change background and text colors
* Modify the line divider color
* Adjust font size
* Add bold text
* Add borders and rounded corners
* Apply padding and margin
* Center the text
* Replace the profile image

Everything updates instantly without refreshing the page.

---

## 📂 File Structure

```
/
├── index.html
├── script.js   // All functions to customize the card
├── styles.css  // Optional: your styling file
└── README.md
```

---

## 🛠️ How It Works

Each button (or trigger) in your UI calls a JavaScript function.
Inside those functions, the script:

1. Prompts the user for an input
2. Applies the new value directly to your DOM element
3. Updates the card live on the page

Example:

```js
function changeName() {
    var newName = prompt("Enter Value Of New Name");
    name.innerHTML = "<b>Name: </b>" + newName;
}
```

---

## 📘 Available Functions

| Function             | Action                             |
| -------------------- | ---------------------------------- |
| `showCard()`         | Display the card                   |
| `hideCard()`         | Hide the card                      |
| `changeName()`       | Update the displayed name          |
| `changeRole()`       | Update the role                    |
| `changeDesc()`       | Update the description             |
| `changeBackground()` | Change the card’s background color |
| `changeTextColor()`  | Change all text colors             |
| `lineColor()`        | Change divider color               |
| `increaseFontSize()` | Set a new font size                |
| `boldText()`         | Make text bold                     |
| `addBorder()`        | Add a custom border                |
| `roundedBorder()`    | Add border radius                  |
| `centerText()`       | Center-align content               |
| `addPadding()`       | Add padding                        |
| `addMargin()`        | Add margin                         |
| `changeLogo()`       | Replace the card’s image           |

---

## 📦 Installation

No installation needed.

Just open the `index.html` file in your browser.

---

## 🧪 Usage

Connect your buttons in HTML to these functions using something like:

```html
<button onclick="changeName()">Change Name</button>
```

The prompts will guide you through the updates.

---

## 🤝 Contributions

Feel free to fork the repo and extend the features — color pickers, sliders, live editors, etc.

---

## 📜 License

This project is free to use and modify.
