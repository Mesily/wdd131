const input = document.querySelector('#favchap');
const button = document.querySelector('button');
const list = document.querySelector('#list');


let chaptersArray = getChapterList() || [];

chaptersArray.forEach(chapter => displayList(chapter));

button.addEventListener('click', function () {

    if (input.value.trim() !== '') {

        const newChapter = input.value.trim();

        for (let chapter of chaptersArray) {
            if (chapter.toLowerCase() === newChapter.toLowerCase()) {
                input.value = '';
                input.focus();
                return;
            }
        }

        displayList(newChapter);

        chaptersArray.push(newChapter);

        setChapterList();

        input.value = '';
        input.focus();
    }

});


function displayList(item) {
    const li = document.createElement('li');
    const deleteButton = document.createElement('button');

    li.textContent = item;
    deleteButton.textContent = '❌';

    li.append(deleteButton);
    list.append(li);

    deleteButton.addEventListener('click', function () {
        list.removeChild(li);
        deleteChapter(li.textContent);
        input.focus();
    });
}

function setChapterList() {
    localStorage.setItem('myFavBOMList', JSON.stringify(chaptersArray));
}

function getChapterList() {
    return JSON.parse(localStorage.getItem('myFavBOMList'));
}

function deleteChapter(chapter) {
    chapter = chapter.slice(0, -1);

    chaptersArray = chaptersArray.filter(item => item !== chapter);

    setChapterList();
}
