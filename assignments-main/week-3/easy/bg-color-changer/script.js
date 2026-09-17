const color_buttons = document.querySelectorAll(".clr-btn");

color_buttons.forEach((button) => {
    button.addEventListener("click", () => {

        const color = button.classList[1];

        document.body.style.backgroundColor = color;

    });
});

const colorInput = document.querySelector(".color-input");
const addButton = document.querySelector(".add_color");

addButton.addEventListener("click",()=>{
    const color = colorInput.value;
    document.body.style.backgroundColor = color;
});