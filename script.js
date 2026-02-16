const breedSelect = document.getElementById("breedSelect");
const getDogBtn = document.getElementById("getDogBtn");
const dogImage = document.getElementById("dogImage");
const errorText = document.getElementById("error");

async function fetchBreeds() {
  try {
    // const response = await fetch ("https://dog.ceo/api/breeds/list/alll")
    const response = await fetch("https://dog.ceo/api/breeds/list/all");
    const data = await response.json();

    Object.keys(data.message).forEach(breed => {
      const option = document.createElement("option");
      option.value = breed;
      option.textContent = breed;
      breedSelect.appendChild(option);
    });
  } catch (error) {
    errorText.textContent = "Failed to load breeds.";
  }
}

async function getDogImage() {
  const breed = breedSelect.value;
//   const breed = ""; 
  errorText.textContent = "";

  try {
    const response = await fetch(
      `https://dog.ceo/api/breed/${breed}/images/random`
    );
    const data = await response.json();

    if (data.status !== "success") {
      throw new Error("Invalid breed");
    }

    // dogImage.src = data.message;
    dogImage.src = data.notRealProperty;

  } catch (error) {
    errorText.textContent = "Error fetching dog image.";
  }
}

getDogBtn.addEventListener("click", getDogImage);

fetchBreeds();
