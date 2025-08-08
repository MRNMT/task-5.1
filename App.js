// Developer data object for devID 6 (kernelKing)
const developer = {
  devID: 6,
  username: "kernelKing",
  yearsExperience: 20,
  isActive: false,
  pictureUrl: "https://api.dicebear.com/9.x/adventurer/svg?seed=kernelKing",
  email: "king@example.com",
  phone: "349-733-9844",
  skills: "C; Linux; Assembly"
};

// Function to create and display the developer card
function createDeveloperCard(dev) {
  // Create card container
  const card = document.createElement('div');
  card.className = 'developer-card';

  // Create image element
  const img = document.createElement('img');
  img.src = dev.pictureUrl;
  img.alt = `${dev.username} avatar`;
  img.className = 'developer-image';
  card.appendChild(img);

  // Create username element
  const username = document.createElement('h2');
  username.textContent = dev.username;
  card.appendChild(username);

  // Create details list
  const details = document.createElement('ul');

  const experience = document.createElement('li');
  experience.textContent = `Years Experience: ${dev.yearsExperience}`;
  details.appendChild(experience);

  const active = document.createElement('li');
  active.textContent = `Active: ${dev.isActive ? "Yes" : "No"}`;
  details.appendChild(active);

  const email = document.createElement('li');
  email.textContent = `Email: ${dev.email}`;
  details.appendChild(email);

  const phone = document.createElement('li');
  phone.textContent = `Phone: ${dev.phone}`;
  details.appendChild(phone);

  const skills = document.createElement('li');
  skills.textContent = `Skills: ${dev.skills}`;
  details.appendChild(skills);

  card.appendChild(details);

  // Append card to body
  document.body.appendChild(card);
}

// Call the function to create the card on page load
window.onload = () => {
  createDeveloperCard(developer);
};
