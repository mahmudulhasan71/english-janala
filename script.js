const createElements = (arr) => {
    const htmlElements = arr.map(el => `<span class="btn">${el}</span>`)
    return htmlElements.join(" ")
}

const loadLevel = () => {
    fetch("https://openapi.programming-hero.com/api/levels/all")
        .then(res => res.json())
        .then(level => displayLevel(level.data))
}

const removeActive = () => {
    const levelButtons = document.querySelectorAll(".level-button")
    levelButtons.forEach(btn => btn.classList.remove("active"))
    // console.log(levelButtons);
}
const manageSpinner = (status) => {
    if (status === true) {
        document.getElementById("spinner").classList.remove("hidden")
        document.getElementById("card-container").classList.add("hidden")
    }
    else {
        document.getElementById("spinner").classList.add("hidden")
        document.getElementById("card-container").classList.remove("hidden")

    }

}
const lessonCard = (id) => {
    manageSpinner(true)
    console.log(id);
    fetch(`https://openapi.programming-hero.com/api/level/${id}`)
        .then(res => res.json())
        .then(Carddata => {
            removeActive()
            const clickBtn = document.getElementById(`lesson-btn-${id}`)
            // console.log(clickBtn);
            clickBtn.classList.add("active")
            displayCard(Carddata)

        })
}
const worddetails = async (id) => {
    const url = `https://openapi.programming-hero.com/api/word/${id}`
    const res = await fetch(url)
    const details = await res.json();
    displayDetails(details.data)

}
const displayDetails = (word) => {
    // console.log(word);

    const detailsBox = document.getElementById("details-container")
    detailsBox.innerHTML = `
        <div class="">
                    <h2 class="font-bold">${word.word} (  :${word.pronunciation})</h2>
                </div>
                <div class="">
                    <h2 class="font-semibold">Meaning</h2>
                    <p>${word.meaning}</p>
                </div>
                <div class="">
                    <h2 class="font-semibold">Example</h2>
                    <p>${word.sentence}</p>
                </div>
                <div class="">
                    <h2 class="font-semibold">synunum</h2>
                    <div class="mt-2">${createElements(word.synonyms)}</div>
                </div>
    
    `
    document.getElementById("my_modal_5").showModal()

}
const displayCard = (cards) => {
    const cardContainer = document.getElementById("card-container")
    cardContainer.innerHTML = ""
    if (cards.data.length === 0) {
        cardContainer.innerHTML = `<div class=" col-span-full rounded-sm p-5 text-center ">
                <img class="mx-auto" src="assets/alert-error.png" alt="">

    <p class="mt-2">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</p>
    <h2 class="text-2xl font-bold pt-3">নেক্সট Lesson এ যান</h2>
</div>`
    }
    manageSpinner(false)



    cards.data.forEach(card => {
        console.log(card);

        const cardDiv = document.createElement("div")
        cardDiv.innerHTML = `    <div class="bg-white h-full  p-2 border-none rounded-sm text-center px-4 py-12 ">
            <h1 class="font-bold text-2xl">${card.word ? card.word : "শব্দ পাওয়া যায়নি"}</h1>
            <h3 class="font-semibold text-x mt-3">Meaning /Pronounciation</h3>
            <h3 class="font-semibold text-xl mt-3">${card.meaning ? card.meaning : "অর্থ পাওয়া যায়নি"}/${card.pronunciation ? card.pronunciation : "pronunciation পাওয়া যায়নি"}</h3>
            <div class="flex justify-between mt-5 p-2">
                <button onclick="worddetails(${card.id})" href=""><i class="fa-solid fa-circle-info"></i></button>
                <button onclick="pronounceWord('${card.word}')" href=""><i class="fa-solid fa-volume-high"></i></button>
                
            </div>

        </div>`
        cardContainer.appendChild(cardDiv)

    })
    manageSpinner(false)




}

const displayLevel = (levels) => {
    // console.log(lavels);
    const levelContainer = document.getElementById("level-container")
    levelContainer.innerHTML = ""
    levels.forEach(level => {
        // console.log(level);
        const levels = document.createElement("div")
        levels.innerHTML = `<button id="lesson-btn-${level.level_no}" onclick="lessonCard(${level.level_no})" class="btn btn-outline btn-primary level-button"><i class="fa-solid fa-book-open"></i>Lesson-${level.level_no}</button>`

        levelContainer.appendChild(levels)


    });


}
loadLevel()

// search 
document.getElementById("input-btn").addEventListener("click",()=>{
    const input=document.getElementById("input-search")
    const searchValue=input.value.trim().toLowerCase()
    fetch("https://openapi.programming-hero.com/api/words/all")
    .then(res=>res.json())
    .then(data=>{
        const allWords=data.data;
        console.log(allWords);
        const filterWords=allWords.filter(word=>
            word.word.toLowerCase().includes(searchValue)
        );
        // displayCard(filterWords)
        displayCard({ data: filterWords });

    })
})

// speaker
function pronounceWord(word) {
  const utterance = new SpeechSynthesisUtterance(word);
  utterance.lang = "en-EN"; // English
  window.speechSynthesis.speak(utterance);
}
