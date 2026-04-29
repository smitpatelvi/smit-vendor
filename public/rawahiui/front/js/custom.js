function pageTop() {
  var windowScrollTop = $(window).scrollTop();
  if(windowScrollTop > $(window).height()){
    $(".scroll-top").addClass("active");
  } else {
    $(".scroll-top").removeClass("active");
  }
}

$(document).ready(function(){
  pageTop();

  $(".scroll-top").on("click", function() {
    $('html, body').animate({
      scrollTop: 0
    },800);
  });

});

$(window).scroll(function() {
  pageTop();
});