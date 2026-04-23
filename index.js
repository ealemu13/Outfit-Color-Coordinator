import { colorsData } from './colors.js'

let chosenColorHex = ''
let chosenScheme = ''
let chosenColorName = ''

document.addEventListener('click', function(e) {
    const chosenColor = e.target.closest('.pallete-choice')
    if (chosenColor && chosenColor.dataset.chosen) {
        highlightChosenColor(chosenColor.dataset.chosen)
        checkChosenColor(chosenColor.dataset.chosen)
    }

    const activeScheme = e.target.closest('.scheme')
    if (activeScheme) {
        highlightChosenScheme(activeScheme.dataset.scheme)
    }

    if (chosenColorHex && chosenScheme) renderPallete()
})

function highlightChosenColor(uuid) {
    const targetColor = colorsData.filter(color => color.uuid === uuid)[0]
    chosenColorHex = targetColor.hex
    chosenColorName = targetColor.name
    const allColors = document.querySelectorAll('.color-container')
    allColors.forEach(color => {
        color.classList.remove('chosen-color')
    })
    document.querySelector(`[data-chosen="${uuid}"] .color-container`).classList.add('chosen-color')
    document.body.style.background = `linear-gradient(to bottom right, whitesmoke, ${targetColor.hex}50)`
}

function checkChosenColor(uuid) {
    const allColorsContainers = document.querySelectorAll('.color-choice .fa-check')
    allColorsContainers.forEach(check => {
        check.classList.remove('visible-check')
    })
    document.querySelector(`[data-chosen="${uuid}"] .color-choice .fa-check`).classList.add('visible-check')
}

function highlightChosenScheme(scheme) {
    chosenScheme = scheme
    const allSchemes = document.querySelectorAll('.scheme')
    allSchemes.forEach(scheme => {
        scheme.classList.remove('scheme-active')
    })
    document.querySelector(`[data-scheme="${scheme}"]`).classList.add('scheme-active')
}

function displayColors(colorsData) {
    const colorsContainer = document.getElementById('pallete-choices')
    let html = ''
    colorsData.forEach(color => {
        html += `
            <div class="pallete-choice" id="color1" data-chosen='${color.uuid}'>
                <div class = 'color-container'>
                    <span class="color-choice" style="background-color: ${color.hex}">
                        <i class="fa-solid fa-check"></i>
                    </span>
                </div>
                <div class='display-color-text'> 
                    <h3>${color.name}</h3>
                    <p>${color.hex}</p>
                </div>  
            </div>
        `
    })
    colorsContainer.innerHTML = html
}

function renderPallete() {
    const paleteResult = document.getElementById('palete-result')
    // console.log(chosenColorHex.slice(1), chosenScheme);
    fetch(`https://www.thecolorapi.com/scheme?hex=${chosenColorHex.slice(1)}&mode=${chosenScheme}&count=5`)
        .then(res => res.json())
        .then(data => {
            console.log(data);
            let html = `
                <div class='color-result'>
                        <span class="color-image" style="background-color: ${chosenColorHex}"></span>
                        <div class='result-color-text'>
                            <h3>${chosenColorName}</h3>
                            <p>${chosenColorHex}</p>
                        </div>
                    </div>  
            `
            data.colors.forEach(color => {
                    html += `
                    <div class='color-result'>
                        <img class="color-image" src="${color.image.bare}" alt="${color.name.value}" >
                        <div class='result-color-text'>
                            <h3>${color.name.value}</h3>
                            <p>${color.hex.value}</p>
                        </div>
                    </div>  
                    `
            })
            // console.log(html);
            paleteResult.innerHTML = html
        })

}

displayColors(colorsData)