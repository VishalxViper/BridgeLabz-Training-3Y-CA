// Q3. Task Manager With Filters (jQuery AJAX + Query Params) -> Port 3003
$(document).ready(function () {
  const TASKS_API = "http://localhost:3003/tasks";

  function renderTasks(tasks) {
    const $list = $("#taskList");
    $list.empty();

    if (!tasks.length) {
      $list.html('<li class="status-banner status-warn">No matching tasks found.</li>');
      return;
    }

    tasks.forEach((task) => {
      const checkedAttr = task.completed ? "checked" : "";
      const doneClass = task.completed ? "task-done" : "";
      $list.append(`
        <li class="task-item" data-id="${task.id}">
          <label class="task-left">
            <input type="checkbox" class="task-checkbox" ${checkedAttr} />
            <span class="task-title ${doneClass}">${task.title}</span>
          </label>
          <span class="pill ${task.completed ? "pill-active" : "pill-inactive"}">${task.priority}</span>
        </li>
      `);
    });
  }

  function loadTasks(filterChoice) {
    const queryParams = {};

    if (filterChoice === "Low" || filterChoice === "Medium" || filterChoice === "High") {
      queryParams.priority = filterChoice;
    } else if (filterChoice === "completed") {
      queryParams.completed = true;
    }

    $.ajax({
      url: TASKS_API,
      method: "GET",
      data: queryParams,
      success: function (tasks) {
        renderTasks(tasks);
      },
      error: function () {
        $("#taskList").html(
          '<li class="status-banner status-error">Error loading tasks from port 3003.</li>'
        );
      }
    });
  }

  // Reload task list using query parameters whenever dropdown changes
  $("#taskFilterSelect").on("change", function () {
    loadTasks($(this).val());
  });

  // Send PATCH request to toggle completed when checkbox is clicked
  $("#taskList").on("change", ".task-checkbox", function () {
    const $item = $(this).closest(".task-item");
    const taskId = $item.data("id");
    const isCompleted = $(this).is(":checked");

    $.ajax({
      url: `${TASKS_API}/${taskId}`,
      method: "PATCH",
      contentType: "application/json",
      data: JSON.stringify({ completed: isCompleted }),
      success: function () {
        $item.find(".task-title").toggleClass("task-done", isCompleted);
        $item
          .find(".pill")
          .toggleClass("pill-active", isCompleted)
          .toggleClass("pill-inactive", !isCompleted);
      },
      error: function () {
        alert("Failed to update task completion status.");
      }
    });
  });

  loadTasks("all");
});
