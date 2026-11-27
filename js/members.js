const members = [
    {
        name: "Martin",
        realName: "Martin Edwards Park",
        img: "images/martin.jpg",
        birth: "20 March 2008",
        nationality: "Korean-Canadian",
        position: "Leader",
        facts: [
            "Sang in the children's choir at the 2018 PyeongChang Winter Olympics",
            "Joined BIGHIT MUSIC as a trainee around 2019-2020",
            "His favorite color is orange, and the members say he eats the fastest"
        ]
    },
    {
        name: "James",
        realName: "Zhao Yufan",
        img: "images/james.jpg",
        birth: "14 October 2005",
        nationality: "Thai-Chinese (Hong Kong)",
        position: "Oldest member",
        facts: [
            "Grew up and went to school in Taiwan",
            "Has a taekwondo black belt and used to play ice hockey",
            "Danced in Jung Kook's \"Seven\" and helped with choreography for TXT and ILLIT"
        ]
    },
    {
        name: "Juhoon",
        realName: "Kim Ju-hoon",
        img: "images/juhoon.jpg",
        birth: "3 January 2008",
        nationality: "Korean",
        position: "Member",
        facts: [
            "Worked as a child model before becoming a trainee",
            "Played basketball on a youth team",
            "Helped create debut songs such as \"What You Want\" and \"FaSHioN\""
        ]
    },
    {
        name: "Seonghyeon",
        realName: "Eom Seong-hyun",
        img: "images/sean.jpg",
        birth: "13 January 2009",
        nationality: "Korean",
        position: "Member",
        facts: [
            "His English name is Sean",
            "Has been training since he was 13 years old",
            "Reportedly worked on more than 100 songs during his trainee days"
        ]
    },
    {
        name: "Keonho",
        realName: "Ahn Geon-ho",
        img: "images/keonho.jpg",
        birth: "14 February 2009",
        nationality: "Korean",
        position: "Maknae (youngest member)",
        facts: [
            "Joined BIGHIT MUSIC in 2021",
            "Helped create four songs on the debut EP, including \"JoyRide\"",
            "Took part in the choreography for \"GO!\""
        ]
    }
];

const cards = document.querySelectorAll(".card-member > div");
const modal = document.querySelector("#member-modal");
const modalImg = document.querySelector("#modal-img");
const modalName = document.querySelector("#modal-name");
const modalRealName = document.querySelector("#modal-realname");
const modalBirth = document.querySelector("#modal-birth");
const modalNationality = document.querySelector("#modal-nationality");
const modalPosition = document.querySelector("#modal-position");
const modalFacts = document.querySelector("#modal-facts");
const modalCounter = document.querySelector("#modal-counter");
const closeBtn = document.querySelector("#modal-close");
const prevBtn = document.querySelector("#modal-prev");
const nextBtn = document.querySelector("#modal-next");

let currentIndex = 0;

function showMember(index) {
    currentIndex = index;
    const member = members[index];

    modalImg.src = member.img;
    modalImg.alt = "Foto " + member.name;
    modalName.textContent = member.name;
    modalRealName.textContent = member.realName;
    modalBirth.textContent = member.birth;
    modalNationality.textContent = member.nationality;
    modalPosition.textContent = member.position;
    modalCounter.textContent = (index + 1) + " / " + members.length;

    modalFacts.innerHTML = "";
    for (let i = 0; i < member.facts.length; i++) {
        const li = document.createElement("li");
        li.textContent = member.facts[i];
        modalFacts.appendChild(li);
    }
}

function openModal(index) {
    showMember(index);
    modal.classList.add("show");
    document.body.style.overflow = "hidden"; 
}

function closeModal() {
    modal.classList.remove("show");
    document.body.style.overflow = "";
}

function nextMember() {
    showMember((currentIndex + 1) % members.length);
}

function prevMember() {
    showMember((currentIndex - 1 + members.length) % members.length);
}

for (let i = 0; i < cards.length; i++) {
    cards[i].addEventListener("click", function () {
        openModal(i);
    });
}

closeBtn.addEventListener("click", closeModal);
nextBtn.addEventListener("click", nextMember);
prevBtn.addEventListener("click", prevMember);

modal.addEventListener("click", function (event) {
    if (event.target === modal) {
        closeModal();
    }
});

document.addEventListener("keydown", function (event) {
    if (!modal.classList.contains("show")) {
        return;
    }

    if (event.key === "Escape") {
        closeModal();
    } else if (event.key === "ArrowRight") {
        nextMember();
    } else if (event.key === "ArrowLeft") {
        prevMember();
    }
});