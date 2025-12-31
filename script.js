const jsonURL = "PASTE_JSON_LINK_HERE"; 
const container = document.getElementById("assets-container");
function createAsset(asset) {
  const div = document.createElement("div");
  div.className = "asset-card";

  div.innerHTML = `
    <h3>${asset.asset_title}</h3>
    <p>${asset.asset_description}</p>
  `;

  return div;
}
fetch(jsonURL)
  .then(response => response.json())
  .then(data => {

    const task = data.tasks[0];

    task.assets.forEach(asset => {
      const card = createAsset(asset);
      container.appendChild(card);
    });

  })
  .catch(error => {
    console.error("Error:", error);
  });