
// 햄버거메뉴 클릭
$('#ham').click(function(){
	$(this).toggleClass('on');
	$("#menu").toggleClass("active");
});

// #first scrooser 색상 변경
var count=0;
var $sumimg;

$(document).ready(function(e){
	setInterval(onChange,1000);
	
	$sumimg=$('.center_fir img');
});

function onChange(){
	count++;
	$sumimg.attr("src","img/scroo"+count+".png");
	if(count>=5){
		count=0;
	}
};


//tboxR
$(window).scroll( function(){
    $('.tboxR').each( function(i){ 
        var top_in = $(this).offset().top + $(this).outerHeight();
        var top_window = $(window).scrollTop() + $(window).height();
        if( top_window > top_in ){
            $(this).animate({'opacity':'1', 'top':'200px'},1100);     
        }   
    });
});

	

//tboxL
$(window).scroll( function(){
    $('.tboxL').each( function(i){
        var left_in = $(this).offset().top + $(this).outerHeight();
        var left_window = $(window).scrollTop() + $(window).height();
        if( left_window > left_in ){   
            $(this).animate({'opacity':'1', 'left':'-100px'},1200);
        }
    }); 
});
    
//fourthtxt li
$(window).scroll( function(){
      $('.fourthtxt li').each( function(i){
          var li_in = $(this).offset().top + $(this).outerHeight();
          var li_window = $(window).scrollTop() + $(window).height();
          if( li_window > li_in ){
              $(this).animate({'opacity':'1'},1500);
          }
      }); 
  });
    




