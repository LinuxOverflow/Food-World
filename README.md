# 🍔 Food World – Mini Project

## 📌 Project Overview

**Food World** is a simple mini web project that demonstrates how a frontend web page communicates with a backend server using **AJAX (XMLHttpRequest)**. The user enters a food item, and the system sends the request to a PHP backend, which responds with an **XML response** that is dynamically displayed on the webpage.

This project is ideal for beginners to understand **client–server communication**, **AJAX polling**, and **XML-based responses**.

---

## 🎯 Objective

* To learn how AJAX works without reloading the page
* To understand frontend–backend interaction
* To handle XML responses from a server using JavaScript
* To build a simple dynamic web application using HTML, JavaScript, and PHP

---

## 🛠️ Technologies Used

* **HTML** – User Interface
* **JavaScript (AJAX)** – Client-side logic and server communication
* **PHP** – Backend processing
* **XML** – Server response format

---

## 📂 Project Structure

```
Food-World/
│
├── index.html        # Main UI
├── food.js           # AJAX logic and DOM handling
├── foodCheck.php     # Backend PHP script
```

---

## ⚙️ How It Works

1. User enters a food item in the input field
2. JavaScript sends a **GET request** using XMLHttpRequest
3. PHP script processes the request
4. PHP returns an **XML response**
5. JavaScript parses the XML and displays the result dynamically
6. The request automatically repeats every second (AJAX polling)

---

## 🚀 How to Run the Project

1. Install a local server (XAMPP / WAMP / LAMP)
2. Place the project folder inside:

   ```
   htdocs/
   ```
3. Start Apache server
4. Open your browser and go to:

   ```
   http://localhost/Food-World/index.html
   ```

⚠️ **Note:** PHP will not work if opened directly without a local server.

---

## ✨ Features

* Real-time AJAX request handling
* XML response parsing
* Dynamic DOM updates
* Simple and beginner-friendly structure

---

## 📚 Learning Outcomes

* Understanding XMLHttpRequest lifecycle
* Working with readyState and status codes
* Parsing XML using JavaScript
* Backend response handling using PHP

---

## 🔮 Future Enhancements

* Replace AJAX polling with button-based requests
* Add CSS styling for better UI
* Use JSON instead of XML
* Add database support (MySQL)
* Implement error handling and validation

---

## 👨‍💻 Author

* **Mini Project by:** *[Harish]*
* **Course:** BSc Computer Science
