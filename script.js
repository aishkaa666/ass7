//  task 0 
$(function () {
  console.log("jquery is ready!");
  $("#checkJQ").on("click", () => alert("jquery works ✓"));
});

// task 1 
$("#textBtn").on("click", () => {
  $("#idPar").text("changed via .text()");
  $(".clsPar").html("<b>changed via .html()</b>");
});
$("#cssBtn").on("click", () =>
  $("p").css({ color: "teal", letterSpacing: "0.3px" })
);
$("#resetBtn").on("click", () => {
  $("p").removeAttr("style");
  $("#idPar").text("selected by id");
  $(".clsPar").text("selected by class");
});

// task 2 
$("#hideBtn").on("click", () => $("#visPar").hide(140));
$("#showBtn").on("click", () => $("#visPar").show(140));
$("#toggleBtn").on("click", () => $("#visPar").toggle(140));

// task 3 
$("#fadeIn").on("click", () => $("#fadeImg").fadeIn(180));
$("#fadeOut").on("click", () => $("#fadeImg").fadeOut(180));
$("#fadeToggle").on("click", () => $("#fadeImg").fadeToggle(160));

// task 4 
$("#panelBtn").on("click", () => $("#panel").slideToggle(180));

//  task 5 
$("#append").on("click", () => $("#list").append("<li>item (appended)</li>"));
$("#prepend").on("click", () => $("#list").prepend("<li>item (prepended)</li>"));
$("#remove").on("click", () => $("#list li").last().remove());

// task 6 
const SRC_ONE = "Minecraft_2024_cover_art.png";
const SRC_TWO = "new_project_88__2_1.webp";

$("#img1").on("click", () => $("#photo").attr("src", SRC_ONE));
$("#img2").on("click", () => $("#photo").attr("src", SRC_TWO));

// Ссылки 
$("#toDocs").on("click", () => $("#link").attr("href", "https://www.pinterest.com").text("pinterest"));
$("#toW3").on("click", () => $("#yt").attr("href", "https://www.youtube.com").text("youtube"));

// task 7 
$("#name").on("input", function(){ $("#liveName").text($(this).val()); });
$("#email").on("input", function(){ $("#liveEmail").text($(this).val()); });

//  tasks 8–10 
const resetBox = ($b) => $b.stop(true, true).css({ left: 0, top: 0, width: 60, height: 60, opacity: 1 });

$("#anim").on("click", () =>
  $("#box").animate({ width: 76, height: 76, left: 36, top: 8 }, 220)
           .animate({ left: 0, top: 0 }, 160)
);

$("#seq").on("click", () => {
  const b = $("#box"); resetBox(b);
  b.animate({ left: 36 }, 180)
   .animate({ top: 28 }, 180)
   .animate({ width: 40, height: 40 }, 180)
   .animate({ left: 0, top: 0, width: 60, height: 60 }, 180);
});

$("#combo").on("click", () =>
  $("#box").animate({ opacity: 0.8, width: 76, left: 40, top: 10 }, 220)
           .animate({ opacity: 1,   width: 60, left: 0,  top: 0  }, 170)
);

// task 11 
$(".head").on("click", function () {
  const body = $(this).next(".body");
  $(".body").not(body).slideUp(160);
  body.slideToggle(160);
});
