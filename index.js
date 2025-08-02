







/*    All Categories     */

var defaultOption = document.querySelector('.defaultOption');
var expand = document.querySelector('.expand');
var ul = document.querySelector('.ul');

defaultOption.onclick= function(){
    ul.classList.toggle('active');
}

expand.onclick = function(){
    ul.classList.toggle('active');
}

function selectOption(listItem){
    var value = listItem.innerHTML;
    defaultOption.innerHTML = value;
    ul.classList.toggle('active');
}

