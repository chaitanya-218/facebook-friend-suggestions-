
# 🌟 Facebook Friend Suggestions

A clean and interactive **Friend Suggestion UI** inspired by Facebook — built using **HTML, CSS, and JavaScript**.  
Users can toggle between **Add Friend** and **Remove Friend**, and the card UI updates dynamically with smooth animations and color changes.


## 🚀 Features
- 🖼️ Beautiful profile cards using high-quality Unsplash images  
- 🎨 Gradient card design with hover effects  
- 👥 Interactive friend toggle system  
  - **Add Friend → Remove Friend**
  - Status: **Stranger → Friends**
  - Smooth color transition  
- 📱 Fully responsive layout  
- 💻 Beginner-friendly and clean code structure  


## 🛠️ Tech Stack
- **HTML5**
- **CSS3**
- **JavaScript (Vanilla)**


## 📁 Project Structure

/
├── index.html
├── style.css
├── script.js
└── README.md


## 💡 How It Works
Each "Add Friend" button listens for a click event and toggles:
------------------------------------------------------------------
| Action                     | Button Text   | Status   | Color  |
|----------------------------|---------------|----------|--------|
| Add Friend → Remove Friend | Remove Friend | Friends  | Blue   |
| Remove Friend → Add Friend | Add Friend    | Stranger | Red    |
------------------------------------------------------------------ 
This is handled using `querySelectorAll()` to target each card individually.


## 🧩 Core JavaScript Logic
let btns = document.querySelectorAll('.button');
let h3s = document.querySelectorAll('.h3');

btns.forEach((btn, index) => {
    let flag = 0;
    
    btn.addEventListener('click', () => {
        if(flag === 0) {
            btn.innerHTML = 'Remove Friend';
            h3s[index].textContent = 'Friends';
            h3s[index].style.color = '#3865e0';
            flag = 1;
        } else {
            btn.innerHTML = 'Add Friend';
            h3s[index].textContent = 'Stranger';
            h3s[index].style.color = 'red';
            flag = 0;
        }
    });
});


## 📦 How to Run Locally

1. Clone the repository:
   git clone https://github.com/chaitanya-218/facebook-friend-suggestions-.git
2. Navigate into the folder
3. Open `index.html` in your browser
4. Enjoy 🎉

