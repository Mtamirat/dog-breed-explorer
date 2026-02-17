# Dog Breed Explorer 🐶

## Overview
Dog Breed Explorer is a small web application that integrates with the Dog CEO public API. 
The application allows users to browse dog breeds and fetch random images of selected breeds.

This project demonstrates:
- API integration using Fetch
- Async/Await
- JSON parsing
- DOM manipulation
- Error handling

---

## API Used
Dog CEO API  
https://dog.ceo/dog-api/



---

## Features
- Fetch and display all available dog breeds
- Select a breed from dropdown
- Fetch random dog image
- Error handling for failed API calls

---

## How to Run

1. Clone the repository:
   git clone https://github.com/YOUR_USERNAME/dog-breed-explorer.git

2. Open the folder in VS Code

3. Open index.html using Live Server
   OR double-click index.html to open in browser

No installation required.

---

## Test Cases

### Normal Cases
1. Select a valid breed → Image loads
2. Change breed → New image loads
3. Click multiple times → Random images load

### Edge Cases
1. API URL typo (network failure) → Error message shown
2. Empty or null breed selection → Validation message shown
3. Corrupted API response → Error handled gracefully

---

## What I Learned
- How to integrate a third-party API
- How to handle asynchronous requests
- How to implement error handling
- How to test edge cases effectively
