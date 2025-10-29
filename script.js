let currentPageUrl = 'https://rickandmortyapi.com/api/character';

window.onload = async () => {
    try {
        await loadCharacters(currentPageUrl)
    } catch(error){
        console.log(error);
        alert('erro ao carregar cards');
    }

    const nextButton = document.getElementById("next-button")
    nextButton.addEventListener('click', loadNextPage)

    const backButton = document.getElementById("back-button")
    backButton.addEventListener('click', loadPreviousPage)
};

async function loadCharacters(url) {
    const mainContent = document.getElementById('main-content')
    mainContent.innerHTML = '';

    try {
        const response = await fetch(url);
        const responseJson = await response.json();

        responseJson.results.forEach((character) => {
            const card = document.createElement("div")
            card.style.backgroundImage = `url(${character.image})`
            card.className = "cards"

            const characterNameBg = document.createElement("div")
            characterNameBg.className = "character-name-bg"

            const characterName = document.createElement("span")
            characterName.className = "character-name"
            characterName.innerText = `${character.name}`

            characterNameBg.appendChild(characterName)
            card.appendChild(characterNameBg)

            card.onclick = ( ) => {
                const modal = document.getElementById("modal")
                modal.style.visibility = "visible"

                const modalContent = document.getElementById("modal-content")
                modalContent.innerHTML = ' '

                const characterImage = document.createElement("div")
                characterImage.style.backgroundImage = 
                `url(${character.image})`
                characterImage.className = "character-image"

                const name = document.createElement("span")
                name.className = "character-details"
                name.innerText = `nome: ${character.name}`;

                const characterStatus = document.createElement("span")
                characterStatus.className = "character-details"
                characterStatus.innerText = `Status: ${convertStatus(character.status)}`;

                const species = document.createElement("span")
                species.className = "character-details"
                species.innerText = `Especie: ${convertSpecies(character.species)}`;

                const gender = document.createElement("span")
                gender.className = "character-details"
                gender.innerText = `Genero: ${convertGender(character.gender)}`;

                const origin = document.createElement("span")
                origin.className = "character-details"
                origin.innerText = `origem: ${character.origin.name === "unknown" ? "desconhecida" : character.origin.name}`;

                modalContent.appendChild(characterImage)
                modalContent.appendChild(name)
                modalContent.appendChild(characterStatus)
                modalContent.appendChild(species)
                modalContent.appendChild(gender)
                modalContent.appendChild(origin)



            }

            mainContent.appendChild(card)
        });

        const nextButton = document.getElementById("next-button")
        const backButton = document.getElementById("back-button")

        nextButton.disabled = !responseJson.info.next
        backButton.disabled = !responseJson.info.prev

        backButton.style.visibility = responseJson.info.prev? "visible" : "hidden"


        currentPageUrl = url

    } catch (error) {
        alert('Erro ao carregar os personagens');
        console.log(error);
        
    }
}

async function loadNextPage(){
    if(!currentPageUrl) return;

    try {
        const response = await fetch(currentPageUrl)
        const responseJson = await response.json()

        await loadCharacters(responseJson.info.next);
    } catch (error) {
        console.log(error)
        alert('Erro ao carregar a proxima página')
        
    }
}

async function loadPreviousPage(){
    if(!currentPageUrl) return;

    try {
        const response = await fetch(currentPageUrl)
        const responseJson = await response.json()

        await loadCharacters(responseJson.info.prev)
    } catch (error) {
        console.log(error)
        alert('Erro ao carregar a página anterior')
        
    }
}

function hideModal(){
    const modal = document.getElementById("modal")
    modal.style.visibility = "hidden"
}

function convertStatus(status) {
    const characterStatus = {
        alive: "vivo(a)",
        dead: "morto(a)",
        unknown: "desconhecido"
    };
    return characterStatus[status.toLowerCase ()] || status;
    
}

function convertSpecies(species) {
    const characterSpecies = {
        human: "humano",
        alien: "alienígena",
        humanoid: "humanoide",
        animal: "animal",
        "mythological creature": "criatura mitologica",
        disease : "doença",
        robot: "robo",
        unknown: "desconhecido"
    };
    return characterSpecies[species.toLowerCase ()] || species;
    
}


function convertGender(gender) {
   const characterGender = {
        male: "macho",
        female: "femea",
        unknown: "desconhecido"
    };
    return characterGender[gender.toLowerCase ()] || gender;
    
}


