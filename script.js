/* ==========================================================
   Daniel Fernandes Construções
   Premium Quote App
   script.js
   Part 1
========================================================== */

const hero = document.querySelector(".hero");
const formContainer = document.querySelector(".form-container");

const startButton = document.querySelector(".start-btn");

const steps = document.querySelectorAll(".step");

const nextButton = document.getElementById("nextBtn");
const backButton = document.getElementById("backBtn");

const progressFill = document.querySelector(".progress-fill");

const form = document.getElementById("quoteForm");

let currentStep = 0;

/* ==========================================================
   START APP
========================================================== */

startButton.addEventListener("click", () => {

    hero.classList.remove("active");
    hero.classList.add("hidden");

    formContainer.classList.remove("hidden");

	// Mostrar o cabeçalho da marca com efeito fade-in premium
    const brandHeader = document.querySelector(".brand-header");
    if (brandHeader) {
        brandHeader.classList.remove("hidden-header");
    }

    currentStep = 0;

    showStep(currentStep);

    updateProgress();

});

/* ==========================================================
   SHOW STEP
========================================================== */

function showStep(index){

    steps.forEach(step =>{

        step.classList.remove("active-step");

    });

    steps[index].classList.add("active-step");

    updateButtons();

}

/* ==========================================================
   NEXT
========================================================== */

nextButton.addEventListener("click", () => {

    if(!validateStep(currentStep)){

        return;

    }

    if(currentStep < steps.length - 1){

        currentStep++;

        showStep(currentStep);

        updateProgress();

        window.scrollTo({

            top:0,

            behavior:"smooth"

        });

    }

});

/* ==========================================================
   BACK
========================================================== */

backButton.addEventListener("click", () => {

    if(currentStep > 0){

        currentStep--;

        showStep(currentStep);

        updateProgress();

        window.scrollTo({

            top:0,

            behavior:"smooth"

        });

    }

});

/* ==========================================================
   UPDATE BUTTONS
========================================================== */

function updateButtons(){

    backButton.style.visibility = currentStep === 0
        ? "hidden"
        : "visible";

    if(currentStep === steps.length - 1){

        nextButton.style.display = "none";

    }else{

        nextButton.style.display = "inline-flex";

    }

}

/* ==========================================================
   PROGRESS BAR
========================================================== */

function updateProgress(){

    const total = steps.length;

    const percent = ((currentStep + 1) / total) * 100;

    progressFill.style.width = percent + "%";

}

/* ==========================================================
   VALIDATION
========================================================== */

function validateStep(index){

    const current = steps[index];

    const requiredInputs = current.querySelectorAll("[required]");

    for(let input of requiredInputs){

        if(input.value.trim() === ""){

            input.focus();

            shake(input);

            return false;

        }

    }

    return true;

}

/* ==========================================================
   SHAKE ANIMATION
========================================================== */

function shake(element){

    element.animate([

        {transform:"translateX(0)"},

        {transform:"translateX(-8px)"},

        {transform:"translateX(8px)"},

        {transform:"translateX(-6px)"},

        {transform:"translateX(6px)"},

        {transform:"translateX(0)"}

    ],{

        duration:350

    });

}

/* ==========================================================
   ENTER KEY SUPPORT
========================================================== */

document.addEventListener("keydown",(event)=>{

    if(event.key !== "Enter") return;

    const activeElement = document.activeElement;

    if(activeElement.tagName === "TEXTAREA") return;

    event.preventDefault();

    if(currentStep < steps.length-1){

        nextButton.click();

    }

});

/* ==========================================================
   INITIAL STATE
========================================================== */

formContainer.classList.add("hidden");

updateButtons();

updateProgress();

/* ==========================================================
   PART 2A
   SINGLE SELECTION ENGINE
========================================================== */

const formData = {

    nome: "",
    telefone: "",
    email: "",
    localizacao: "",

    tipoImovel: "",
    estadoImovel: "",
    trabalhos: [],

    orcamento: "",
    inicio: "",

    materiais: "",

    visita: "",

    observacoes: "",

    imagens: []

};

/* ==========================================================
   CARD QUESTIONS
========================================================== */

const cardQuestions = [

    {
        step:4,
        key:"tipoImovel"
    },

    {
        step:5,
        key:"estadoImovel"
    },

    {
        step:7,
        key:"orcamento"
    },

    {
        step:8,
        key:"inicio"
    },

    {
        step:9,
        key:"materiais"
    },

    {
        step:10,
        key:"visita"
    }

];

/* ==========================================================
   INITIALIZE CARD QUESTIONS
========================================================== */

cardQuestions.forEach(question=>{

    const step = steps[question.step];

    const buttons = step.querySelectorAll(".cards button");

    buttons.forEach(button=>{

        button.addEventListener("click",()=>{

            buttons.forEach(btn=>{

                btn.classList.remove("active");

            });

            button.classList.add("active");

            formData[question.key] = button.innerText.trim();

            saveProgress();

        });

    });

});

/* ==========================================================
   SAVE TEXT INPUTS
========================================================== */

document.querySelectorAll("input").forEach(input=>{

    input.addEventListener("input",()=>{

        switch(input.id){

            case "nome":

                formData.nome = input.value;

                break;

            case "telefone":

                formData.telefone = input.value;

                break;

            case "email":

                formData.email = input.value;

                break;

            case "localizacao":

                formData.localizacao = input.value;

                break;

        }

        saveProgress();

    });

});

const observacoes = document.getElementById("observacoes");

if(observacoes){

    observacoes.addEventListener("input",()=>{

        formData.observacoes = observacoes.value;

        saveProgress();

    });

}

/* ==========================================================
   SAVE LOCAL STORAGE
========================================================== */

function saveProgress(){

    localStorage.setItem(

        "df-construcoes",

        JSON.stringify(formData)

    );

}

/* ==========================================================
   RESTORE DATA
========================================================== */

function restoreProgress(){

    const saved = localStorage.getItem("df-construcoes");

    if(!saved) return;

    const data = JSON.parse(saved);

    Object.assign(formData,data);

    if(formData.nome)
        document.getElementById("nome").value=formData.nome;

    if(formData.telefone)
        document.getElementById("telefone").value=formData.telefone;

    if(formData.email)
        document.getElementById("email").value=formData.email;

    if(formData.localizacao)
        document.getElementById("localizacao").value=formData.localizacao;

    if(formData.observacoes)
        document.getElementById("observacoes").value=formData.observacoes;

    cardQuestions.forEach(question=>{

        const step = steps[question.step];

        const buttons = step.querySelectorAll(".cards button");

        buttons.forEach(button=>{

            if(button.innerText.trim()===formData[question.key]){

                button.classList.add("active");

            }

        });

    });

}

/* ==========================================================
   VALIDATE CARD STEPS
========================================================== */

const originalValidation = validateStep;

validateStep = function(index){

    if(!originalValidation(index))
        return false;

    const question = cardQuestions.find(q=>q.step===index);

    if(question){

        if(formData[question.key]===""){

            const cards =

                steps[index].querySelector(".cards");

            cards.animate([

                {transform:"translateX(0)"},

                {transform:"translateX(-8px)"},

                {transform:"translateX(8px)"},

                {transform:"translateX(0)"}

            ],{

                duration:300

            });

            return false;

        }

    }

    return true;

};

/* ==========================================================
   RESTORE ON LOAD
========================================================== */

restoreProgress();

/* ==========================================================
   PART 2B
   MULTI SELECTION ENGINE
========================================================== */

const workCheckboxes = document.querySelectorAll(
    ".checkbox-grid input[type='checkbox']"
);

/* ==========================================================
   UPDATE WORK LIST
========================================================== */

function updateSelectedWorks(){

    formData.trabalhos = [];

    workCheckboxes.forEach(box=>{

        if(box.checked){

            formData.trabalhos.push(box.value);

        }

    });

    saveProgress();

}

/* ==========================================================
   CHECKBOX EVENTS
========================================================== */

workCheckboxes.forEach(box=>{

    box.addEventListener("change",()=>{

        updateSelectedWorks();

        const label = box.closest("label");

        if(label){

    if(box.checked){

        label.classList.add("selected");

    }else{

        label.classList.remove("selected");

    }

    label.animate(

        [

            {
                transform:"scale(.98)"
            },

            {
                transform:"scale(1.02)"
            },

            {
                transform:"scale(1)"
            }

        ],

        {

            duration:220,

            easing:"ease"

        }

    );

}

    });

});

/* ==========================================================
   RESTORE CHECKBOXES
========================================================== */

function restoreWorks(){

    if(!formData.trabalhos.length)
        return;

    workCheckboxes.forEach(box=>{

        box.checked = formData.trabalhos.includes(box.value);

    });

}

/* ==========================================================
   VALIDATE WORK STEP
========================================================== */

const previousValidation = validateStep;

validateStep = function(step){

    if(!previousValidation(step))
        return false;

    /*
        Step 6 = Trabalhos
    */

    if(step===6){

        if(formData.trabalhos.length===0){

            const grid = document.querySelector(".checkbox-grid");

            grid.animate(

                [

                    {
                        transform:"translateX(0)"
                    },

                    {
                        transform:"translateX(-10px)"
                    },

                    {
                        transform:"translateX(10px)"
                    },

                    {
                        transform:"translateX(-8px)"
                    },

                    {
                        transform:"translateX(8px)"
                    },

                    {
                        transform:"translateX(0)"
                    }

                ],

                {

                    duration:350

                }

            );

            return false;

        }

    }

    return true;

};

/* ==========================================================
   RESTORE ON LOAD
========================================================== */

restoreWorks();

/* ==========================================================
   PART 3
   UPLOAD PREVIEW & WHATSAPP INTEGRATION
========================================================== */

const fileInput = document.querySelector(".upload-box input[type='file']");
const uploadBox = document.querySelector(".upload-box");
let uploadedFiles = [];

// Criar e injetar o contentor de pré-visualização dinamicamente após a upload-box
const previewGrid = document.createElement("div");
previewGrid.className = "preview-grid";
uploadBox.parentNode.insertBefore(previewGrid, uploadBox.nextSibling);

/* --- Gestão do Upload & Previews --- */
fileInput.addEventListener("change", (e) => {
    const files = Array.from(e.target.files);
    
    // Limpar previews anteriores e atualizar array em memória
    previewGrid.innerHTML = "";
    uploadedFiles = files;

    files.forEach(file => {
        if (!file.type.startsWith("image/")) return;

        const reader = new FileReader();
        reader.onload = (event) => {
            const img = document.createElement("img");
            img.src = event.target.result;
            previewGrid.appendChild(img);
        };
        reader.readAsDataURL(file);
    });
});

/* --- Integração com o WhatsApp --- */
form.addEventListener("submit", (e) => {
    e.preventDefault();

    // Define aqui o número de telefone de destino (com indicativo, ex: 351xxxxxxxxx)
    const telefoneDestino = "351915417722"; 

    // Construção da mensagem formatada com emojis e quebras de linha
    let msg = `*Novo Pedido de Orçamento - Daniel Fernandes Construções*\n\n`;
    msg += `👤 *Nome:* ${formData.nome}\n`;
    msg += `📞 *Telefone:* ${formData.telefone}\n`;
    if (formData.email) msg += `📧 *Email:* ${formData.email}\n`;
    msg += `📍 *Localização:* ${formData.localizacao}\n\n`;
    
    msg += `🏠 *Tipo de Imóvel:* ${formData.tipoImovel}\n`;
    msg += `🧱 *Estado do Imóvel:* ${formData.estadoImovel}\n`;
    msg += `🛠️ *Trabalhos:* ${formData.trabalhos.join(", ")}\n\n`;
    
    msg += `💰 *Orçamento Previsto:* ${formData.orcamento}\n`;
    msg += `📅 *Previsão de Início:* ${formData.inicio}\n`;
    msg += `💎 *Já possui materiais?:* ${formData.materiais}\n`;
    msg += `🚗 *Visita ao local?:* ${formData.visita}\n\n`;
    
    if (formData.observacoes) {
        msg += `📝 *Observações:* ${formData.observacoes}\n`;
    }

    if (uploadedFiles.length > 0) {
        msg += `\n📸 *Nota:* O cliente selecionou *${uploadedFiles.length} fotografia(s)* para anexar à conversa.`;
    }

    // Codificar URL e abrir nova aba/aplicação do WhatsApp
    const url = `https://wa.me/${telefoneDestino}?text=${encodeURIComponent(msg)}`;
    window.location.href = url;
});
