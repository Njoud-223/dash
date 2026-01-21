// script.js


let currentDate = new Date();


const data = {
    snapchat: {},
    tiktok: {},
    x: {}
};


function generateDataForDate(date) {
    return {
        views: Math.floor(Math.random() * 1000),
        clicks: Math.floor(Math.random() * 500),
        visitors: Math.floor(Math.random() * 300),
        likes: Math.floor(Math.random() * 200),
        cost: (50 + Math.random() * 450).toFixed(2)
    };
}


function getData(platform, date) {
    const dateStr = date.toISOString().split('T')[0]; // YYYY-MM-DD
    if (!data[platform][dateStr]) {
        data[platform][dateStr] = generateDataForDate(date);
    }
    return data[platform][dateStr];
}


let currentPlatform = 'snapchat';


function toEnglishNumber(num) {
    return num.toString().replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d));
}


function updateDateDisplay() {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    document.getElementById('currentDate').textContent = currentDate.toLocaleDateString('en-US', options);
}


function updateCards() {
    const stats = getData(currentPlatform, currentDate);
    document.getElementById('views').textContent = toEnglishNumber(stats.views);
    document.getElementById('clicks').textContent = toEnglishNumber(stats.clicks);
    document.getElementById('visitors').textContent = toEnglishNumber(stats.visitors);
    document.getElementById('likes').textContent = toEnglishNumber(stats.likes);
    document.getElementById('cost').textContent = toEnglishNumber(stats.cost) + " ريال";
}


function selectPlatform(platform) {
    currentPlatform = platform;
    updateCards();
}


const minDate = new Date();
minDate.setDate(minDate.getDate() - 1);
const maxDate = new Date();
maxDate.setDate(maxDate.getDate() + 1);


function prevDate() {
    const tempDate = new Date(currentDate);
    tempDate.setDate(tempDate.getDate() - 1);
    if (tempDate >= minDate) {
        currentDate = tempDate;
        updateDateDisplay();
        updateCards();
    }
}

function nextDate() {
    const tempDate = new Date(currentDate);
    tempDate.setDate(tempDate.getDate() + 1);
    if (tempDate <= maxDate) {
        currentDate = tempDate;
        updateDateDisplay();
        updateCards();
    }
}


window.onload = function() {
    updateDateDisplay();
    updateCards();
};
