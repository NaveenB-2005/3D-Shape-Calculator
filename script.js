const shapeSelect = document.getElementById("shape");
const inputsDiv = document.getElementById("inputs");
const calcBtn = document.getElementById("calcBtn");
const volumeOut = document.getElementById("volume");
const surfaceOut = document.getElementById("surface");

// Show input fields dynamically
shapeSelect.addEventListener("change", () => {
  const shape = shapeSelect.value;
  inputsDiv.innerHTML = "";

  if (shape === "cube") {
    inputsDiv.innerHTML = `
      <div class="form-group">
        <label for="cubeSide">Side Length:</label>
        <input type="number" id="cubeSide" placeholder="Enter side length">
      </div>`;
  }

  else if (shape === "sphere") {
    inputsDiv.innerHTML = `
      <div class="form-group">
        <label for="sphereRadius">Radius:</label>
        <input type="number" id="sphereRadius" placeholder="Enter radius">
      </div>`;
  }

  else if (shape === "cylinder") {
    inputsDiv.innerHTML = `
      <div class="form-group">
        <label for="cylRadius">Radius:</label>
        <input type="number" id="cylRadius" placeholder="Enter radius">
      </div>
      <div class="form-group">
        <label for="cylHeight">Height:</label>
        <input type="number" id="cylHeight" placeholder="Enter height">
      </div>`;
  }

  else if (shape === "cone") {
    inputsDiv.innerHTML = `
      <div class="form-group">
        <label for="coneRadius">Radius:</label>
        <input type="number" id="coneRadius" placeholder="Enter radius">
      </div>
      <div class="form-group">
        <label for="coneHeight">Height:</label>
        <input type="number" id="coneHeight" placeholder="Enter height">
      </div>`;
  }

  else if (shape === "box") {
    inputsDiv.innerHTML = `
      <div class="form-group">
        <label for="boxLength">Length:</label>
        <input type="number" id="boxLength" placeholder="Enter length">
      </div>
      <div class="form-group">
        <label for="boxWidth">Width:</label>
        <input type="number" id="boxWidth" placeholder="Enter width">
      </div>
      <div class="form-group">
        <label for="boxHeight">Height:</label>
        <input type="number" id="boxHeight" placeholder="Enter height">
      </div>`;
  }
});

// Perform calculations
calcBtn.addEventListener("click", () => {
  const shape = shapeSelect.value;
  let volume = 0, surface = 0;

  if (shape === "cube") {
    const side = parseFloat(document.getElementById("cubeSide").value);
    if (isNaN(side) || side <= 0) return showError();
    volume = Math.pow(side, 3);
    surface = 6 * Math.pow(side, 2);
  }

  else if (shape === "sphere") {
    const r = parseFloat(document.getElementById("sphereRadius").value);
    if (isNaN(r) || r <= 0) return showError();
    volume = (4/3) * Math.PI * Math.pow(r, 3);
    surface = 4 * Math.PI * Math.pow(r, 2);
  }

  else if (shape === "cylinder") {
    const r = parseFloat(document.getElementById("cylRadius").value);
    const h = parseFloat(document.getElementById("cylHeight").value);
    if (isNaN(r) || isNaN(h) || r <= 0 || h <= 0) return showError();
    volume = Math.PI * Math.pow(r, 2) * h;
    surface = 2 * Math.PI * r * (r + h);
  }

  else if (shape === "cone") {
    const r = parseFloat(document.getElementById("coneRadius").value);
    const h = parseFloat(document.getElementById("coneHeight").value);
    if (isNaN(r) || isNaN(h) || r <= 0 || h <= 0) return showError();
    const l = Math.sqrt(r*r + h*h); // slant height
    volume = (1/3) * Math.PI * Math.pow(r, 2) * h;
    surface = Math.PI * r * (r + l);
  }

  else if (shape === "box") {
    const l = parseFloat(document.getElementById("boxLength").value);
    const w = parseFloat(document.getElementById("boxWidth").value);
    const h = parseFloat(document.getElementById("boxHeight").value);
    if (isNaN(l) || isNaN(w) || isNaN(h) || l <= 0 || w <= 0 || h <= 0) return showError();
    volume = l * w * h;
    surface = 2 * (l*w + w*h + l*h);
  }

  // Display results
  volumeOut.textContent = "Volume: " + volume.toFixed(2);
  surfaceOut.textContent = "Surface Area: " + surface.toFixed(2);
});

function showError() {
  volumeOut.textContent = "Volume: Invalid Input";
  surfaceOut.textContent = "Surface Area: Invalid Input";
}
