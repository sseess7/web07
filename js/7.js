$(function(){
    $("#menu>li").mouseover(function(){
        $(this).children(".sub-menu").stop().slideDown();
    })
    $("#menu>li").mouseleave(function(){
        $(this).children(".sub-menu").stop().slideUp();
    })

    sliding();

    $("#tab>li").on("click", function(){
        $("#tab>li>a").removeClass("on-click");
        $(this).children("a").addClass("on-click");

        $(".contents>div").css("display", "none");
        $($(this).children("a").attr("href")).css("display", "block");
    })

    $("#click").on("click", function(){
        $("#layer-wrap").css("display", "block");
    })
    $("#close").on("click", function(){
        $("#layer-wrap").css("display", "none");
    })
});

var now = 0;
var tot = 2;

function sliding(){
    var imgs = $(".imgs").find("img");

    imgs.eq(2).css("display", "none");
    imgs.eq(1).css("display", "none");

    setInterval(function(){
        
        if(now == tot) now = 0;
        else now ++;

        imgs.eq(now-1).stop().fadeOut(1000);
        imgs.eq(now).stop().fadeIn(1000);

    }, 3000);
};