 const responsive ={
     0:{
         items:1
     },
     320:{
         items:1
     },
     560:{
         items:2
     },
     960:{
         items:3
     }
 }
 $(document).ready(function(){

    $nav = $('.nav');
    $toggleCollapse = $('.toggle-collpase');

    /*  click event on toggle manu*/

    $toggleCollapse.click(function(){
        $nav.toggleClass('collpase');
    })

    $('.owl-carousel').owlCarousel({
        loop:true,
        autoplay:false,
        autoplayTimeout:3000,
        dots:false,
        nav:true,
        navText:[$('.owl-navigationson .owl-nav-prev'),$('.owl-navigationson .owl-nav-next')],
        responsive:responsive
    });

    //click to scrol top
    $(".move-up span").click(function(){
        $("html, body").animate({
            scrollTop:0
        }, 10000);
    })
 })