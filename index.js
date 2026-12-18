const video = [
    {
        id: 1,
        title: 'Угадай Настоящего Музыканта! Взрослые Угадывают MADK1D (Сатир, Янчик, Эмир, Сабина, Кокошка, Карен)',
        prosmotr: '22 842 362',
        img: 'madkid.jpg',
    },
    {
        id: 2,
        title: 'Угадай Блогера! Взрослые Угадывают Мамикса! (Сатир, Эмир Кашоков, SQWOZ BAB, Кореш, ФрамеТамер и др)',
        prosmotr: '11 833 355', 
        img: 'bloger.jpg',
    },
    {
        id: 3,
        title: 'Угадай Настоящего Экстрасенса! Взрослые Угадывают (Сатир, Хазяева, DK, Sqwoz Bab, Кокошка, Данон)',
        prosmotr: '14 638 580',
        img: 'extrasens.jpg',
    },
    {
        id: 4,
        title: 'Угадай Комика ! Взрослые Угадывают Сергея Орлова (Сатир, BigRussianBoss, Кукояка, Шакулин, SqwozBab)',
        prosmotr: '10 410 534',
        img: 'komik.jpg',
    },
    {
        id: 6,
        title: 'Угадай Долларового Миллионера! Взрослые угадывают Бустера (Сатир, Кореш, Ростик, Сквозьбаб, Кокошка)',
        prosmotr: '15 798 784',
        img: 'milioner.jpg',
    },
    {
        id: 7,
        title: 'Угадай Настоящего Рэпера, но Наоборот! Взрослые угадывают Toxi$ (Сатир, Хазяева, Кокошка, Дилблин)',
        prosmotr: '16 361 626',
        img: 'reper.jpg',
    },
]

const novi = document.getElementById('novi')
const popular = document.getElementById('popular')
const old = document.getElementById('old')
const cardList = document.getElementById('cardList')
const Btn = document.getElementById('Btn')
const ot = document.getElementById('ot')
const ott = document.getElementById('ott')
const inputSearch = document.getElementById('inputSearch')
const videoGrid = document.getElementById('videoGrid')
const videoName = document.getElementById('videoName')
const videoPoster = document.getElementById('videoPoster')
const category = document.getElementById('category')


function categorysList(){
    cardList.innerHTML = ""

    video.forEach((video) => {
        const item = document.createElement('li');
        item.className = "videoitem"

        const poster = document.createElement('img');
        poster.src = video.img;
        poster.alt = '';
        poster.width = 64;

        const title = document.createElement('span');
        title.textContent = video.title;

        const prosmotr = document.createElement('span');
        prosmotr.textContent = video.prosmotr;

        item.append(poster, title, prosmotr)
        cardList.append(item)
    })
}
categorysList()