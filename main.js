fetch("https://petstore3.swagger.io/api/v3/pet", {
  method: "POST",
  headers: {
    "Content-Type": "application/json"
  },
  body: JSON.stringify({
    id: 12345,
    name: "Barsik",
    status: "available"
  })
})
.then(res => res.json())
.then(data => console.log("Created:", data));

fetch("https://petstore3.swagger.io/api/v3/pet/12345", {
  method: "DELETE"
})
.then(res => console.log("Pet deleted"));
