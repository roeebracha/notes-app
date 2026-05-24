function addNewCategory (){

let userCategoryInput =  document.getElementById('user-category-input').innerHTML;
const mainContainer = document.getElementById('main-container');
document.getElementById('add-category-btn').addEventListener('click',() => {
    const newCategoryItem = document.createElement('li');
    newCategoryItem.textContent = userCategoryInput;
    document.getElementById('task-list').appendChild(newCategoryItem);
});
}


addNewCategory();