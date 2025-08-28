//getiing elements
const star1=document.getElementById('star1')
const star2=document.getElementById('star2')
const star3=document.getElementById('star3')
const star4=document.getElementById('star4')
const star5=document.getElementById('star5')
const star6=document.getElementById('star6')
const star7=document.getElementById('star7')
const star8=document.getElementById('star8')
const home=document.getElementById('home')
const review=document.getElementById('review')
const aboutus=document.getElementById('about')
////Event listener
events()
function events(){
////Click events
star1.addEventListener('click',function(){
star1.style.color='blue'
})
////Star2 mouse over
star2.addEventListener('click',function(){
    star2.style.color='blue'
    })
////Star3 mouse over
star3.addEventListener('click',function(){
    star3.style.color='blue'
    })

////Star4 mouse over
star4.addEventListener('click',function(){
    star4.style.color='blue'
    })
////Star5 mouse over
star5.addEventListener('click',function(){
    star5.style.color='blue'
    })

////Star6 mouse over
star6.addEventListener('click',function(){
    star6.style.color='blue'
    })
////Star7 mouse over
star7.addEventListener('click',function(){
    star7.style.color='blue'
    })

////Star8  mouse over
star8.addEventListener('click',function(){
    star8.style.color='blue'
    })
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