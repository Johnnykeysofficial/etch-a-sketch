
      const gridContainer = document.getElementById('grid-container');
      const colorPicker = document.getElementById('color-picker');
      const eraserBtn = document.getElementById('eraser');
      const rainbowBtn = document.getElementById('rainbow');
      const gridSizeInput = document.getElementById('grid-size');
      const gridsizeBtn = document.getElementById('grid-btn');
      const clearBtn = document.getElementById('clear-btn');

      let currentColor = '#000000';
      let mode = 'color';
      //This function create the size of the cell by 1fr 
      // i.e both sides get an equal sizes of 1fr.
      function createGrid(size) {
        gridContainer.innerHTML = "";
        gridContainer.style.gridTemplateColumns = `repeat(${size}, 1fr)`;
        gridContainer.style.gridTemplateRows = `repeat(${size}, 1fr)`;
        
        //This block of code repeats the cell size simultaneouly and also adds a CSS style to the created cells.
        for (let i = 0; i < size * size; i++) {
          const cell = document.createElement('div');
          cell.classList.add('grid-cell');

          //This block add a mouseover events to the cells and also declear conditions to erase, reset and apply colors to the cells.
          cell.addEventListener('mouseover', () => {
            if (mode === 'color') {
              cell.style.backgroundColor = currentColor;
            } else if (mode === 'eraser') {
              cell.style.backgroundColor = 'white';
            } else if (mode === 'rainbow') {
              cell.style.backgroundColor = getRandomColor();
            }
          });

          gridContainer.appendChild(cell);
        }
      }

      //This block generates a random color.
      function getRandomColor() {
        const letters = '0123456789ABCDEF';
        let color = '#';
        for (let i = 0; i < 6; i++) {
          color += letters[Math.floor(Math.random() * 16)];
        }
        return color;
      }

      //This block adds a click event to the clear, rainbow,and eraser button also the  colorPicker when clicked the cell run according the condition asign to each button and input.
      clearBtn.addEventListener('click', () => {
        const cells = document.querySelectorAll(".grid-cell");
        cells.forEach(cell => cell.style.backgroundColor = 'white');
      });

      colorPicker.addEventListener('input', (e) => {
        currentColor = e.target.value;
        mode = 'color';
      });

      rainbowBtn.addEventListener('click', () => {
        mode = 'rainbow';
      });

      eraserBtn.addEventListener('click', () => {
        mode = 'eraser';
      });

      //This block adds a click event to the size input box and delcearing a condition that says the size should be greater than 2 and not less than 64 if this condition are not mate during the game play it will throw an aleart that says grid size must b/w 2 and 64.
      gridsizeBtn.addEventListener('click', () => {
        let size = parseInt(gridSizeInput.value);
        if (size >= 2 && size <= 64) {
          createGrid(size);
        } else {
          alert('Grid size must be between 2 and 64');
        }
      });

      createGrid(16);
    
  