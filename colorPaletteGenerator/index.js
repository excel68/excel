const generateBtn = 
document.getElementById("generate-btn");

generateBtn.addEventListener("click", function () {
      alert("button clicked");
      // get input
      const numColors = 
document.getElementById("num-colors-input").value;
      const colorFormat = 
document.getElementById("color-format-input").value;
      const colorScheme =
document.getElementById("color-scheme-input").value;
      const colorPalette =
document.getElementById("color-palette");

      // clear old colors
      colorPalette.innerHTML = "";
      
      for (let i = 0; i < numColors; i++) {
          
          // create color box
          const colorBox = document.createElement("div");
          colorBox.classList.add("color-box");

          let randomColor;

          // hex color
         if (colorFormat === "hex") {
         randomColor = "#" + 
Math.floor(Math.random()* 16777215). toString(16);
      }

          // rgb color
      else if (colorFormat ==="rgb") {
            const r = Math.floor(Math.random()* 256);
            const g = Math.floor(Math.random()* 256);
            const b = Math.floor(Math.random()* 256);

            randomColor = "rgb(" + r + ", " + g + ", " + b +
            ")";
      }

          // hsl color
      else if (colorFormat === "hsl") {
           const h = Math.floor(Math.random()* 360);
           const s = Math.floor(Math.random()* 100); 
           const r = Math.floor(Math.random()* 100);
           
            randomColor = "hsl(" + h + ", " + s + "%, " + l +
            "%)";

      }
           // apply color 
          colorBox.style.backgroundColor = randomColor;

          // ad box to page
          colorPalette.appendChild(colorBox);
      }
          //  show values in condole
    console.log(numColors);
    console.log(colorFormat);
    console.log(colorScheme);
    
});