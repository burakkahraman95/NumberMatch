// main.js

// Returns an array of adjacent buttons that have the same value as the clicked button
function getMatchingButtons(numberButton) {
    let myValue = numberButton.getAttribute('data-value');
    let myTD = numberButton.parentNode;
    let myTR = myTD.parentNode;

    let buttons = [];

    // Check RIGHT neighbor
    let nextTD = myTD.nextSibling;
    if (nextTD) {
        let nextButton = nextTD.querySelector('button');
        if (nextButton && nextButton.getAttribute('data-value') === myValue) {
            buttons.push(nextButton);
        }
    }

    // Check LEFT neighbor
    let prevTD = myTD.previousSibling;
    if (prevTD) {
        let prevButton = prevTD.querySelector('button');
        if (prevButton && prevButton.getAttribute('data-value') === myValue) {
            buttons.push(prevButton);
        }
    }

    // Get which column we are in (to check above and below)
    let myIndex = Array.from(myTR.children).indexOf(myTD);

    // Check UP neighbor (previous row, same column)
    let prevTR = myTR.previousSibling;
    if (prevTR) {
        let upTD = prevTR.children[myIndex];
        if (upTD) {
            let upButton = upTD.querySelector('button');
            if (upButton && upButton.getAttribute('data-value') === myValue) {
                buttons.push(upButton);
            }
        }
    }

    // Check DOWN neighbor (next row, same column)
    let nextTR = myTR.nextSibling;
    if (nextTR) {
        let downTD = nextTR.children[myIndex];
        if (downTD) {
            let downButton = downTD.querySelector('button');
            if (downButton && downButton.getAttribute('data-value') === myValue) {
                buttons.push(downButton);
            }
        }
    }

    return buttons;
}

function setupNumberButton(numberButton) {

    // CLICK: if 2+ matching neighbors exist (3 total), merge them
    numberButton.addEventListener('click', function () {
        let buttons = getMatchingButtons(numberButton);
        console.log('Matching neighbors:', buttons);

        if (buttons.length >= 2) {
            console.log('MATCH! Merging tiles...');

            // Remove each matching neighbor tile, reset its cell to empty
            for (let btn of buttons) {
                let td = btn.parentNode;
                td.innerHTML = '&nbsp;';
                td.setAttribute('class', 'Tile Tile--empty');
            }

            // New value = SUM of all matching tiles (neighbors + the clicked tile itself)
            // Example: 3 tiles of value 1 → (2 neighbors + 1 clicked) × 1 = 3
            // Example: 3 tiles of value 3 → (2 + 1) × 3 = 9
            let tileValue = parseInt(numberButton.getAttribute('data-value'));
            let newValue = (buttons.length + 1) * tileValue;
            numberButton.setAttribute('data-value', String(newValue));
            numberButton.textContent = String(newValue);
        }
    });

    // MOUSEOVER: highlight matching neighbor cells
    numberButton.addEventListener('mouseover', function () {
        let buttons = getMatchingButtons(numberButton);
        for (let btn of buttons) {
            btn.parentNode.classList.add('Tile--highlight');
        }
    });

    // MOUSELEAVE: remove all highlights
    numberButton.addEventListener('mouseleave', function () {
        const allTDs = document.querySelectorAll('#app td');
        for (let td of allTDs) {
            td.classList.remove('Tile--highlight');
        }
    });

}

console.log('Main.js loaded!');
