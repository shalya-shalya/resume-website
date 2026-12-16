$(document).ready(function () {
  // Smooth reveal on load
  $("main section").hide().fadeIn(400);

  // Show More / Show Less toggle on Home page
  $("#showMore").click(function () {
    $("#extraInfo").slideToggle(400);
    if ($(this).text().trim() === "Show More") {
      $(this).text("Show Less");
    } else {
      $(this).text("Show More");
    }
  });

  // Print / Save as PDF on Resume page
  $("#printResume").click(function () {
    window.print();
  });
});
