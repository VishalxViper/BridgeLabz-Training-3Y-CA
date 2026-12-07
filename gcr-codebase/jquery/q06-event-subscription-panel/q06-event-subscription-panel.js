// Q6 - Event Subscription Panel
$(document).ready(function () {
  let notificationsEnabled = true;

  // 5. Dynamically insert a success message into the DOM
  function showStatusMessage(message) {
    $("#statusContainer").html(`<p class="status-toast">${message}</p>`);
  }

  function handleTopicClick() {
    if (!notificationsEnabled) {
      showStatusMessage("Notifications are currently disabled. Click Subscribe to enable.");
      return;
    }
    const topicName = $(this).find(".topic-label").text();
    showStatusMessage(`Notifications active for topic: "${topicName}"`);
  }

  // Attach .on() click handler to initial topic items
  $("#topicList .topic-item").on("click", handleTopicClick);

  // 1. Subscribe -> enable notifications
  $("#subscribeAllBtn").on("click", function () {
    notificationsEnabled = true;
    $("#topicList .topic-item").css("opacity", "1");
    showStatusMessage("Subscribed! All event notifications are now enabled.");
  });

  // 2. Unsubscribe -> disable notifications
  $("#unsubscribeAllBtn").on("click", function () {
    notificationsEnabled = false;
    $("#topicList .topic-item").css("opacity", "0.55");
    showStatusMessage("Unsubscribed! Notifications have been disabled.");
  });

  // 3. Dynamically add new subscription topics & attach .on() click events
  $("#addTopicBtn").on("click", function () {
    const topicText = $("#newTopicInput").val().trim();
    if (!topicText) return;

    const $newItem = $(`
      <li class="topic-item">
        <span class="topic-label">${topicText}</span>
        <button type="button" class="danger remove-topic-btn">Unsubscribe &amp; Detach</button>
      </li>
    `);

    $newItem.on("click", handleTopicClick);
    $("#topicList").append($newItem);
    $("#newTopicInput").val("");
    showStatusMessage(`Added topic "${topicText}" and attached .on() listener.`);
  });

  // 4. Remove specific subscription and detach .off() event
  $("#topicList").on("click", ".remove-topic-btn", function (event) {
    event.stopPropagation();
    const $item = $(this).closest(".topic-item");
    const removedTitle = $item.find(".topic-label").text();

    // Detach jQuery event handlers with .off() before removing
    $item.off("click");
    $item.remove();
    showStatusMessage(`Detached .off() events and removed "${removedTitle}".`);
  });
});
