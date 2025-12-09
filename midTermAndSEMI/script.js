
$(function () {
  
  function reset($el, x = 10, y = 10, w = 40, h = 40, opacity = 1) {
    $el.stop(true).css({ left: x, top: y, width: w, height: h, opacity: opacity });
  }

  $("#btnShow").on("click", () => $("#panel1").show(200));
  $("#btnHide").on("click", () => $("#panel1").hide(200));
  $("#btnToggle").on("click", () => $("#panel1").toggle(200));

  $("#btnFadeIn").on("click", () => $("#panel2").fadeIn(300));
  $("#btnFadeOut").on("click", () => $("#panel2").fadeOut(300));
  $("#btnFadeToggle").on("click", () => $("#panel2").fadeToggle(300));
  $("#btnFadeTo").on("click", () => $("#panel2").fadeTo(200, 0.2));

  $("#btnSlideDown").on("click", () => $("#panel3").slideDown(250));
  $("#btnSlideUp").on("click", () => $("#panel3").slideUp(250));
  $("#btnSlideToggle").on("click", () => $("#panel3").slideToggle(250));

  const $dot = $("#dot");
  $("#btnMove").on("click", () => {
    reset($dot);
    $dot.animate({ left: 200 }, 600, "swing");
  });
  $("#btnGrow").on("click", () => {
    $dot.stop(true).animate({ width: 90, height: 90 }, 400, "linear");
  });
  $("#btnReset").on("click", () => reset($dot));

  const $chain = $("#chainDot");
  $("#btnChain").on("click", () => {
    reset($chain);
    $chain
      .fadeOut(300)
      .delay(200)
      .fadeIn(300)
      .slideUp(250)
      .slideDown(250)
      .animate({ left: 220 }, 400)
      .animate({ left: 10 }, 400);
  });
  $("#btnStop").on("click", () => $chain.stop(true));

  const $ease = $("#easeDot");
  function easeTo(type) {
    reset($ease, 10, 10);
    $ease.animate({ left: 220 }, 900, type);
  }
  $("#btnLinear").on("click", () => easeTo("linear"));
  $("#btnSwing").on("click", () => easeTo("swing"));
  $("#btnEaseIn").on("click", () => easeTo("easeInQuad"));
  $("#btnEaseOut").on("click", () => easeTo("easeOutQuad"));
  $("#btnEaseInOut").on("click", () => easeTo("easeInOutQuad"));
  $("#btnEaseReset").on("click", () => reset($ease, 10, 10));
});
