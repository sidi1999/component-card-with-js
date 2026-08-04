const btnShare =  document.getElementById("share");
const cardShare = document.getElementById("share-card");
const shareIcon = document.getElementById("share-icon");

shareIcon.addEventListener('click', (e) => {
    cardShare.classList.toggle("hidden");
});
btnShare.addEventListener('click', (e) => {
    cardShare.classList.toggle("hidden");
});

