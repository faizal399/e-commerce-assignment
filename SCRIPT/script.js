let collectionContainer = document.querySelectorAll(".collection-container")
let celebrationCards = document.querySelectorAll(".celebration-Cards")
const collection_obj = [
    {
        url: "/assests/Images/Collection-card-images/rings.png",
        title: "Rings"
    },
    {
        url: "/assests/Images/Collection-card-images/Earrings.png",
        title: "Earrings"
    },
    {
        url: "/assests/Images/Collection-card-images/Pendants.png",
        title: "Pendants"
    },
    {
        url: "/assests/Images/Collection-card-images/Necklace.png",
        title: "Necklace"
    },
    {
        url: "/assests/Images/Collection-card-images/Bangles.png",
        title: "Bangles"
    },
    {
        url: "/assests/Images/Collection-card-images/Bracellets.png",
        title: "Bracelets"
    },
    {
        url: "/assests/Images/Collection-card-images/Accessories.png",
        title: "Accessories"
    },
]


const celebration_obj = [{
    img: "/assests/Images/Celebration-images/Birthday.png",
    title: "Birthday",
    subtitle: "Celebrate their special day with a timeless piece that shines as bright as they do.",
    giftref: "Shop Birthday Gifts &rarr;"
},
{
    img: "/assests/Images/Celebration-images/Anniversary.png",
    title: "Anniversary",
    subtitle: "Mark your love story with jewellery that symbolizes everlasting connection and devotion.",
    giftref: "Shop Anniversary Gifts &rarr;"
}, {
    img: "/assests/Images/Celebration-images/Engagement.png",
    title: "Engagement",
    subtitle: "Begin forever with a piece that captures the promise of your beautiful journey ahead",
    giftref: "Shop Birthday Gifts &rarr;"
}
]

collectionContainer = document.querySelector(".collection-container");
console.log(collectionContainer);
celebrationCards = document.querySelector(".celebration-Cards")
console.log(celebrationCards)

function renderCelebration() {
    celebrationCards.innerHTML = celebration_obj.map((item) => `<div class="celebration-card">
                    <img src="${item.img}" alt="">
                    <div>
                     <h4>${item.title}</h4>
                    <p>${item.subtitle}</p>
                    </div>
                   
                    <div class="giftref">${item.giftref}</div>
                </div>
                `)
        .join("")

}

renderCelebration()

function renderCollections() {
    collectionContainer.innerHTML = collection_obj
        .map(
            (item) => `
        <div class="collection-card">
          <img 
            class="collection-img" 
            src="${item.url}" 
            alt="${item.title}"
            loading="lazy"
          >
          <h3 class="collection-card-subtext">${item.title}</h3>
        </div>
      `
        )
        .join("");
}

renderCollections();