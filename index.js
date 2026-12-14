const video = [
    {
        id: 1,
        title: 'Угадай Настоящего Музыканта! Взрослые Угадывают MADK1D (Сатир, Янчик, Эмир, Сабина, Кокошка, Карен)',
        prosmotr: '22 842 362',
        img: 'image/madkid.jpg',
    },
    {
        id: 2,
        title: 'Угадай Блогера! Взрослые Угадывают Мамикса! (Сатир, Эмир Кашоков, SQWOZ BAB, Кореш, ФрамеТамер и др)',
        prosmotr: '11 833 355', 
        img: 'image/bloger.jpg',
    },
    {
        id: 3,
        title: 'Угадай Настоящего Экстрасенса! Взрослые Угадывают (Сатир, Хазяева, DK, Sqwoz Bab, Кокошка, Данон)',
        prosmotr: '14 638 580',
        img: 'image/extrasens.jpg',
    },
    {
        id: 4,
        title: 'Угадай Комика ! Взрослые Угадывают Сергея Орлова (Сатир, BigRussianBoss, Кукояка, Шакулин, SqwozBab)',
        prosmotr: '10 410 534',
        img: 'image/komik.jpg',
    },
    {
        id: 6,
        title: 'Угадай Долларового Миллионера! Взрослые угадывают Бустера (Сатир, Кореш, Ростик, Сквозьбаб, Кокошка)',
        prosmotr: '15 798 784',
        img: 'image/milioner.jpg',
    },
    {
        id: 7,
        title: 'Угадай Настоящего Рэпера, но Наоборот! Взрослые угадывают Toxi$ (Сатир, Хазяева, Кокошка, Дилблин)',
        prosmotr: '16 361 626',
        img: 'image/reper.jpg',
    },
]
const titleInput = document.getElementById("title") //метод поиска элемента по его уникальному идентификатору
const roomInput = document.getElementById("room")
const categoryS = document.getElementById("category")
const PlusBtn = document.getElementById("Btn")
const message = document.getElementById("message")
const New = document.getElementById("new")
const Popular = document.getElementById("popular")
const Old = document.getElementById("old")