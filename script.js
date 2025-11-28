let btns = document.querySelectorAll('.button');
let h3s = document.querySelectorAll('.h3');

btns.forEach((btn, index) => {
    let flag = 0;
    
    btn.addEventListener('click', () => {
        if(flag === 0) {
            btn.innerHTML = 'Remove Friend';
            h3s[index].textContent = 'Friends';
            h3s[index].style.color = '#3865e0';
            flag = 1;
        } else {
            btn.innerHTML = 'Add Friend';
            h3s[index].textContent = 'Stranger';
            h3s[index].style.color = 'red';
            flag = 0;
        }
    });
});