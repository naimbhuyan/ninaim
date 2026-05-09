//----rv ber----//
$('.hide').hide();

$('.r-nav').hide();

$('.show').click(function(){
    $('.r-nav').show();
    $('.show').hide();
    $('.hide').show();
})

$('.hide').click(function(){
    $('.r-nav').hide();
    $('.show').show();
    $('.hide').hide();
})

$('.remove').click(function(){
    $('.r-nav').hide();
    $('.show').show();
    $('.hide').hide();
})

//----rv ber----//

//----styky manu ber---//
$(window).on("scroll",function(){

    if($(window).scrollTop()){
        $('.nav-ber').addClass('bl')
    }
    else{
        $('.nav-ber').removeClass('bl')
    }

})
//----styky manu ber---//

//------typing animation------//
var typed = new Typed(".typing", {
    strings: ["Web Designer", "Freelancer", "You Tubar"],
    typeSpeed: 100,
    backSpeed:60,
    loop:true
});

var typed = new Typed(".typied", {
    strings: ["Naim Ul Islam"],
    typeSpeed: 100,
    backSpeed:60,
    loop:true
});
//------typing animation------//












