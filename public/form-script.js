document.getElementById("reviewForm").addEventListener("submit", async function (e) {
  e.preventDefault();

  const formData = new FormData(this);
  const data = {
    name: formData.get("name"),
    email: formData.get("email"),
    gender: formData.get("gender"),
    genres: document.getElementById("multiInput").value,
    likes: formData.get("likes"),
    dislikes: formData.get("dislikes"),
    suggestions: formData.get("suggestions"),
  };

  try {
    const res = await fetch("http://localhost:5000/api/reviews", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    const result = await res.json();
    alert(result.message || "Submitted successfully!");
    this.reset();
    document.getElementById("multiInput").value = "";
  } catch (err) {
    alert("Error submitting the form.");
    console.error(err);
  }
});

function fetchReviews() {
  window.location.href = "reviews.html";
}
