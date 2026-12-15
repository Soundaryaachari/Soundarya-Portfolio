$(function () {
  // Mobile navigation
  $(".menu-toggle").on("click", function () {
    const isOpen = $(".nav-links").hasClass("open");
    $(".nav-links").toggleClass("open");
    $(this).attr("aria-expanded", String(!isOpen));
  });

  // Project category filters
  $(".filter-btn").on("click", function () {
    const filter = $(this).data("filter");
    $(".filter-btn").removeClass("selected");
    $(this).addClass("selected");
    $(".project-card").each(function () {
      const category = $(this).data("category");
      $(this).toggle(filter === "all" || category === filter);
    });
  });

  // Front-end demo form only: it does not send or store messages.
  $("#contact-form").on("submit", function (event) {
    event.preventDefault();
    if (this.checkValidity()) {
      $("#form-status").text("Thank you! Your details are valid. This demo form does not send messages.");
      this.reset();
    }
  });
});
