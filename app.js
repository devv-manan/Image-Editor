let filters = {
    brightness: { value: 100, min: 0, max: 200, unit: '%' },
    contrast: { value: 100, min: 0, max: 200, unit: '%' },
    exposure: { value: 100, min: 0, max: 200, unit: '%' },
    saturation: { value: 100, min: 0, max: 260, unit: '%' },
    hueRotation: { value: 0, min: 0, max: 360, unit: 'deg' },
    blur: { value: 0, min: 0, max: 20, unit: 'px' },
    grayscale: { value: 0, min: 0, max: 100, unit: '%' },
    sepia: { value: 0, min: 0, max: 100, unit: '%' },
    opacity: { value: 100, min: 0, max: 100, unit: '%' },
    invert: { value: 0, min: 0, max: 100, unit: '%' }
};

const imageCanvas = document.querySelector("#image-canvas");
const imageInput = document.querySelector("#image-input");
const canvasCtx = imageCanvas.getContext("2d");
const restBtn = document.querySelector("#reset-btn");
const downloadBtn = document.querySelector("#download-btn");
let activeImage = null;

const filtersContainer = document.querySelector(".filters");

function createFilterElement(name, filterData) {
    const div = document.createElement("div");
    div.classList.add("filter");

    const labelWrapper = document.createElement("div");
    labelWrapper.style.display = "flex";
    labelWrapper.style.justifyContent = "space-between";

    const label = document.createElement("p");
    label.innerText = name.charAt(0).toUpperCase() + name.slice(1);

    const valueDisplay = document.createElement("span");
    valueDisplay.innerText = `${filterData.value}${filterData.unit}`;

    labelWrapper.appendChild(label);
    labelWrapper.appendChild(valueDisplay);

    const input = document.createElement("input");
    input.type = "range";
    input.id = name;
    input.min = filterData.min;
    input.max = filterData.max;
    input.value = filterData.value;

    input.addEventListener("input", (e) => {
        const val = e.target.value;
        valueDisplay.innerText = `${val}${filterData.unit}`;

        filters[name].value = val;

        applyFilters();
    });

    div.appendChild(labelWrapper);
    div.appendChild(input);

    return div;
}

imageInput.addEventListener('change', (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const imagePlaceholder = document.querySelector(".placeholder");
    if (imagePlaceholder) imagePlaceholder.style.display = "none";

    activeImage = new Image();
    activeImage.src = URL.createObjectURL(file);

    activeImage.onload = () => {
        imageCanvas.width = activeImage.width;
        imageCanvas.height = activeImage.height;
        applyFilters(); 
    }
});

function applyFilters() {
    if (!activeImage) return;

    canvasCtx.clearRect(0,0, imageCanvas.width, imageCanvas.height);
    const f = filters;

    canvasCtx.filter = `
        brightness(${f.brightness.value}${f.brightness.unit})
        contrast(${f.contrast.value}${f.contrast.unit})
        saturate(${f.saturation.value}${f.saturation.unit})
        hue-rotate(${f.hueRotation.value}${f.hueRotation.unit})
        blur(${f.blur.value}${f.blur.unit})
        grayscale(${f.grayscale.value}${f.grayscale.unit})
        sepia(${f.sepia.value}${f.sepia.unit})
        opacity(${f.opacity.value}${f.opacity.unit})
        invert(${f.invert.value}${f.invert.unit})
    `.trim();

    canvasCtx.drawImage(activeImage, 0, 0);
}

function createFilters(){
    filtersContainer.innerHTML = "";
    Object.keys(filters).forEach(key => {
        const filterElement = createFilterElement(key, filters[key]);
        filtersContainer.appendChild(filterElement);
    });
}

restBtn.addEventListener("click", () => {
    filters = {
        brightness: { value: 100, min: 0, max: 200, unit: '%' },
        contrast: { value: 100, min: 0, max: 200, unit: '%' },
        exposure: { value: 100, min: 0, max: 200, unit: '%' },
        saturation: { value: 100, min: 0, max: 260, unit: '%' },
        hueRotation: { value: 0, min: 0, max: 360, unit: 'deg' },
        blur: { value: 0, min: 0, max: 20, unit: 'px' },
        grayscale: { value: 0, min: 0, max: 100, unit: '%' },
        sepia: { value: 0, min: 0, max: 100, unit: '%' },
        opacity: { value: 100, min: 0, max: 100, unit: '%' },
        invert: { value: 0, min: 0, max: 100, unit: '%' }
    };
    applyFilters();
    createFilters();
});

downloadBtn.addEventListener('click',()=>{
    const link =  document.createElement("a");
    link.download = "edited-image.png"
    link.href =  imageCanvas.toDataURL();
    link.click();
})

createFilters();