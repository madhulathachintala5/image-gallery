const images = [
    "images/nature1.jpg",
    "images/nature2.jpg",
    "images/nature3.jpg",
    "images/animal.jpg",
    "images/animal1.jpg",
    "images/animal2.jpg",
    "images/bird1.jpg",
    "images/bird2.jpg",
    "images/bird3.jpg"
];
let index = 0;
function openLightbox(i){
    index = i;
    document.getElementById("lightbox").style.display = "flex";
    showImage();
}
function closeLightbox(){
    document.getElementById("lightbox").style.display="none";
}
function showImage(){
    document.getElementById("lightImg").src = images[index];
}
function changeImage(step){
    index = (index + step + images.length)% images.length;
    showImage();
}
function filterImages(category){
    let cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        if(category === 'all' || card.classList.contains(category)){
            card.classList.remove('hide');
        }
        else{
            card.classList.add('hide');
        }
    });
}