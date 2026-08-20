let btn = document.getElementById('theme-btn');

btn.addEventListener('click' , ()=>{
    document.body.classList.toggle('Dark-Mode');
    
    if(document.body.classList.contains('Dark-Mode')){
        btn.textContent = ' Light Mode';
    }
    else{
        btn.textContent = ' Dark Mode ';
    }
})