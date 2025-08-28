///Getting elements
let button=document.getElementById('btn')
const home=document.getElementById('home')
const review=document.getElementById('review')
const aboutus=document.getElementById('about')
events()
function events(){
    button.addEventListener('mouseover',function(){
        button.style.background='orange'
        button.style.color='white'
        button.style.borderRadius='12px'
        button.style.fontSize='25px'
    })
    ///Mouse out
    button.addEventListener('mouseout',function(){
        button.style.background='blue'
        button.style.color='white'
        button.style.borderRadius='12px'
        button.style.fontSize='25px'
    })
    ////Navbar styles
     ////Home
     home.addEventListener('mouseover',function(){
        home.style.color='blue'
    })
    ///Mouse out
    home.addEventListener('mouseout',function(){
        home.style.color='orange'
    })
    ///Reviwe
    review.addEventListener('mouseover',function(){
        review.style.color='blue'
    })
     ///Mouse out
     review.addEventListener('mouseout',function(){
        review.style.color='orange'
    })
    ///About us
    aboutus.addEventListener('mouseover',function(){
        aboutus.style.color='blue'
    })
     ///Mouse out
     aboutus.addEventListener('mouseout',function(){
        aboutus.style.color='orange'
    })
    
}
