const video = [
    {
        id: 1,
        title: 'Угадай Настоящего Музыканта! Взрослые Угадывают MADK1D (Сатир, Янчик, Эмир, Сабина, Кокошка, Карен)',
        prosmotr: '22',
        img: 'madkid.jpg',
    },
    {
        id: 2,
        title: 'Угадай Блогера! Взрослые Угадывают Мамикса! (Сатир, Эмир Кашоков, SQWOZ BAB, Кореш, ФрамеТамер и др)',
        prosmotr: '11', 
        img: 'bloger.jpg',
    },
    {
        id: 3,
        title: 'Угадай Настоящего Экстрасенса! Взрослые Угадывают (Сатир, Хазяева, DK, Sqwoz Bab, Кокошка, Данон)',
        prosmotr: '14',
        img: 'extrasens.jpg',
    },
    {
        id: 4,
        title: 'Угадай Комика ! Взрослые Угадывают Сергея Орлова (Сатир, BigRussianBoss, Кукояка, Шакулин, SqwozBab)',
        prosmotr: '10',
        img: 'komik.jpg',
    },
    {
        id: 6,
        title: 'Угадай Долларового Миллионера! Взрослые угадывают Бустера (Сатир, Кореш, Ростик, Сквозьбаб, Кокошка)',
        prosmotr: '15',
        img: 'milioner.jpg',
    },
    {
        id: 7,
        title: 'Угадай Настоящего Рэпера, но Наоборот! Взрослые угадывают Toxi$ (Сатир, Хазяева, Кокошка, Дилблин)',
        prosmotr: '16',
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


function Videos(list) {
    videoGrid.innerHTML = '';

    list.forEach((item, index) => {
        const card = document.createElement('div');
        card.className = 'videogrid';

        const poster = document.createElement('img');
        poster.src = item.img;
        poster.alt = '';

        const info = document.createElement('div');
        info.className = 'videoinfo';

        const title = document.createElement('div');
        title.className = 'videotitle';
        title.textContent = item.title;

        const views = document.createElement('div');
        views.className = 'videoviews';
        views.textContent = item.prosmotr + ' млн просмотров';

        const deleted = document.createElement('button');
        deleted.textContent = 'Удалить';
        deleted.type = 'button';

        deleted.addEventListener('click', () => {
            video.splice(index, 1);
            renderVideos(video);
        });

        info.append(title, views, deleted);
        card.append(poster, info);
        videoGrid.append(card);
    });
}
categorysList()