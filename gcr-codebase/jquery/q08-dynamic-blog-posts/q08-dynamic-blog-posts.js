// Q8 - Dynamic Blog Posts
$(document).ready(function () {
  let postCounter = 6;

  function buildPostElement(title, isFeatured = false) {
    const label = title || (isFeatured ? `Featured Architecture Guide #${postCounter++}` : `Engineering Update #${postCounter++}`);
    return $(`
      <article class="blog-post">
        <h3>${label}</h3>
        <p>${isFeatured ? "Pinned editorial highlight for all subscribers." : "Newly published engineering note."}</p>
      </article>
    `);
  }

  // 1. "Add New Post" -> append to bottom of list
  $("#addPostBtn").on("click", function () {
    const customTitle = $("#postTitleInput").val().trim();
    $("#blogFeed").append(buildPostElement(customTitle, false));
    $("#postTitleInput").val("");
  });

  // 2. "Prepend Featured Post" -> add at top of list
  $("#prependPostBtn").on("click", function () {
    const customTitle = $("#postTitleInput").val().trim();
    $("#blogFeed").prepend(buildPostElement(customTitle, true));
    $("#postTitleInput").val("");
  });

  // 3. "Remove Last Post" -> delete last element
  $("#removeLastBtn").on("click", function () {
    $("#blogFeed .blog-post").last().remove();
  });

  // 4. Add tags to posts using .before() and .after()
  $("#addTagsBtn").on("click", function () {
    $("#blogFeed .blog-post").each(function () {
      if ($(this).find(".post-tag").length > 0) return;
      const $heading = $(this).find("h3");
      $heading.before('<span class="post-tag">#Engineering</span>');
      $heading.after('<span class="post-tag">#Verified</span>');
    });
  });

  // 5. Highlight posts containing specific keywords dynamically
  $("#highlightKeywordBtn").on("click", function () {
    const keyword = $("#keywordInput").val().trim().toLowerCase() || "cloud";
    $("#blogFeed .blog-post").each(function () {
      const matches = $(this).text().toLowerCase().includes(keyword);
      $(this).toggleClass("keyword-match", matches);
    });
  });
});
