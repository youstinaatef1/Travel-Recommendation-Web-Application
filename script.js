// قاعدة بيانات الأماكن (كل فئة فيها صورتين من موقع Unsplash مجاني وجاهز)
const travelData = {
    beach: [
        { name: "Maldives Islands", img: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8", desc: "Clear blue waters and white sands perfect for relaxation." },
        { name: "Bora Bora", img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e", desc: "Luxury overwater bungalows and beautiful coral reefs." }
    ],
    temple: [
        { name: "Angkor Wat, Cambodia", img: "https://images.unsplash.com/photo-1600513524007-a15152a6b5e5", desc: "The largest religious monument in the world with stunning architecture." },
        { name: "Kyoto Temples, Japan", img: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e", desc: "Beautiful traditional golden and wooden Buddhist temples." }
    ],
    country: [
        { name: "Italy", img: "https://images.unsplash.com/photo-1516483638261-f4dbaf036963", desc: "Famous for its rich history, art, fashion, and amazing food." },
        { name: "Switzerland", img: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b", desc: "Breathtaking landscapes, snowy Alps, and crystal-clear lakes." }
    ]
};

function searchRecommendations() {
    const input = document.getElementById('searchInput').value.toLowerCase().trim();
    const container = document.getElementById('recommendationsContainer');
    const resultsSection = document.getElementById('results');
    
    container.innerHTML = ""; // مسح النتائج السابقة

    let key = "";
    if (input.includes("beach") || input.includes("shores") || input.includes("شاطئ")) key = "beach";
    else if (input.includes("temple") || input.includes("historic") || input.includes("معبد")) key = "temple";
    else if (input.includes("country") || input.includes("italy") || input.includes("switzerland") || input.includes("دولة")) key = "country";

    if (key && travelData[key]) {
        resultsSection.classList.remove('hidden');
        travelData[key].forEach(place => {
            const card = document.createElement('div');
            card.classList.add('card');
            card.innerHTML = `
                <img src="${place.img}" alt="${place.name}">
                <h3>${place.name}</h3>
                <p>${place.desc}</p>
            `;
            container.appendChild(card);
        });
        // الانتقال التلقائي لمكان النتائج
        resultsSection.scrollIntoView({ behavior: 'smooth' });
    } else {
        alert("Please search for 'beach', 'temple', or 'country' to see results!");
    }
}