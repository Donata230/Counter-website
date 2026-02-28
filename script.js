// COUNTER
const decreaseBtn = document.getElementById("decrease");

const resetBtn = document.getElementById("reset");

const increaseBtn = document.getElementById("increase");

const counterValue = document.getElementById("counter-value");

let count = 0;
decreaseBtn.onclick = function () {
  count--;
  counterValue.textContent = count;
}

increaseBtn.onclick = function() {
  count++;
  counterValue.textContent = count;
}

resetBtn.onclick = function() {
  count = 0;
  counterValue.textContent = count;
}



   //LOAD USERS
const loadBtn = document.getElementById("loadUsers");
const container = document.getElementById("usersContainer");

loadBtn.addEventListener("click", async () => {
  
  container.innerHTML = "Loading...";
  
  try {
    
    const response =
      await fetch("https://jsonplaceholder.typicode.com/users");
    
    const users = await response.json();
    
    container.innerHTML = "";
    
    users.forEach(user => {
      
      const card = document.createElement("div");
      card.className = "user-card";
      
      card.innerHTML = `
        <h4>${user.name}</h4>
        <p><strong>Email:</strong> ${user.email}</p>
        <p><strong>Phone:</strong> ${user.phone}</p>
        <p><strong>Company:</strong> ${user.company.name}</p>
      `;
      
      container.appendChild(card);
    });
    
    loadBtn.disabled = false;
    loadBtn.textContent = "Load Users";
    
  } catch (error) {
    
    container.innerHTML = "Failed to load users.";
    console.error(error);
  }
  
});

//DARK MODE TOGGLE

const toggleBtn = document.getElementById("toggle");

toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  
  toggleBtn.textContent =
    document.body.classList.contains("dark") ?
    "☀️" :
    "🌙";
});