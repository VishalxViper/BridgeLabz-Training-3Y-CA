// Q1: Dynamic Product List Manager (Add, Edit, Delete Using Event Delegation)
if (typeof document !== "undefined") {
  const productForm = document.getElementById("productForm");
  const productInput = document.getElementById("productInput");
  const productList = document.getElementById("productList");

  let activeEditingSpan = null;

  function createProductItem(name) {
    const li = document.createElement("li");
    li.className = "product-item";

    const titleSpan = document.createElement("span");
    titleSpan.className = "product-title";
    titleSpan.textContent = name;

    const actionsDiv = document.createElement("div");
    actionsDiv.className = "actions";

    const editBtn = document.createElement("button");
    editBtn.type = "button";
    editBtn.className = "btn-edit";
    editBtn.textContent = "Edit";

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className = "btn-delete";
    deleteBtn.textContent = "Delete";

    actionsDiv.append(editBtn, deleteBtn);
    li.append(titleSpan, actionsDiv);
    return li;
  }

  function finishInlineEdit(spanEl) {
    if (!spanEl) return;
    spanEl.contentEditable = "false";
    spanEl.classList.remove("editing");
    const updatedText = spanEl.textContent.trim();
    if (!updatedText) {
      spanEl.textContent = "Untitled Product";
    } else {
      spanEl.textContent = updatedText;
    }
    if (activeEditingSpan === spanEl) {
      activeEditingSpan = null;
    }
  }

  productForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const productName = productInput.value.trim();
    if (!productName) return;

    const item = createProductItem(productName);
    productList.appendChild(item);
    productInput.value = "";
    productInput.focus();
  });

  // Event delegation on parent <ul> for Edit and Delete buttons
  productList.addEventListener("click", (event) => {
    const target = event.target;
    const itemLi = target.closest(".product-item");
    if (!itemLi) return;

    if (target.classList.contains("btn-delete")) {
      if (activeEditingSpan && itemLi.contains(activeEditingSpan)) {
        activeEditingSpan = null;
      }
      itemLi.remove();
      return;
    }

    if (target.classList.contains("btn-edit")) {
      if (activeEditingSpan && !itemLi.contains(activeEditingSpan)) {
        finishInlineEdit(activeEditingSpan);
      }
      const titleSpan = itemLi.querySelector(".product-title");
      titleSpan.contentEditable = "true";
      titleSpan.classList.add("editing");
      titleSpan.focus();
      activeEditingSpan = titleSpan;
    }
  });

  // Save on Enter key as well
  productList.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && event.target.classList.contains("product-title")) {
      event.preventDefault();
      finishInlineEdit(event.target);
    }
  });

  // Auto-save when clicking outside the currently edited item
  document.addEventListener("click", (event) => {
    if (!activeEditingSpan) return;
    const activeItem = activeEditingSpan.closest(".product-item");
    if (activeItem && !activeItem.contains(event.target)) {
      finishInlineEdit(activeEditingSpan);
    }
  });
} else {
  console.log("Open q01-product-list-manager/index.html in a browser to test DOM interactions.");
}
