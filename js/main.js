// ====== Select Elements ====== //
// Select all buttons
let allButton = document.querySelectorAll(".buttons button");
// Element to display results
let results = document.querySelector(".result > span");
// Main input field
let theInp = document.getElementById("the-inp");

// ====== Add Event Listeners To Buttons ====== //
allButton.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    // Check which button was clicked
    if (e.target.classList.contains("check-item")) {
      checkItem(); // Check if an item exists
    }
    if (e.target.classList.contains("add-item")) {
      addItem(); // Add new item
    }
    if (e.target.classList.contains("delete-item")) {
      deleteItem(); // Delete item
    }
    if (e.target.classList.contains("show-items")) {
      showItem(); // Show all items
    }
  });
});

// ====== Helper Function ====== //
// Show error if input is empty
function checkInputEmpty() {
  results.innerHTML = "Input can't be empty";
}

// ====== Check Item Function ====== //
function checkItem() {
  if (theInp.value !== "") {
    if (localStorage.getItem(theInp.value)) {
      results.innerHTML = `Found Local Storage item called <span>${theInp.value}</span>`;
    } else {
      results.innerHTML = `No Local Storage item with the name <span>${theInp.value}</span>`;
    }
  } else {
    checkInputEmpty();
  }
}

// ====== Add Item Function ====== //
function addItem() {
  let add_Item = document.getElementsByClassName("add-item")[0];
  let existingInput = document.querySelector(".value-input");

  if (theInp.value.trim() !== "") {
    // If value input doesn't exist, create it
    if (!existingInput) {
      add_Item.textContent = "Confirm Your Local Storage";

      let val = document.createElement("input");
      val.className = "value-input";
      val.placeholder = "Set Your Value Here";
      theInp.after(val);
    } else {
      // Save item to localStorage if value is provided
      if (existingInput.value.trim() === "") return;

      localStorage.setItem(theInp.value.trim(), existingInput.value.trim());
      theInp.value = "";
      add_Item.textContent = "Add Item";
      existingInput.remove();
    }
  } else {
    checkInputEmpty();
  }
}

// ====== Delete Item Function ====== //
function deleteItem() {
  if (theInp.value !== "") {
    if (localStorage.getItem(theInp.value)) {
      localStorage.removeItem(theInp.value);
      results.innerHTML = `Local Storage item <span>${theInp.value}</span> deleted`;
      theInp.value = "";
    } else {
      results.innerHTML = `No Local Storage item with the name <span>${theInp.value}</span>`;
    }
  } else {
    checkInputEmpty();
  }
}

// ====== Pagination Variables ====== //
let currentPage = 1,
  itemsPerPage = 2;

// Helper function to create elements
const el = (tag, cls = "", txt = "") => {
  let e = document.createElement(tag);
  if (cls) e.className = cls;
  if (txt) e.textContent = txt;
  return e;
};

// ====== Show Items Function ====== //
function showItem(page = 1) {
  results.innerHTML = ""; // Clear previous results
  currentPage = page;
  let keys = Object.keys(localStorage),
    totalPages = Math.ceil(keys.length / itemsPerPage);

  if (!keys.length) return (results.textContent = "Local Storage is empty");

  // Create list container
  let list = el("ul", "items-list");

  // Loop through items for current page
  keys.slice((page - 1) * itemsPerPage, page * itemsPerPage).forEach((key) => {
    let li = el("li", "item"),
      header = el("div", "item-header"),
      arrow = el("span", "arrow", "▶"),
      title = el("span", "item-title", key),
      details = el("div", "item-details", localStorage.getItem(key)),
      updateBtn = el("button", "update-btn", "Update");

    // Append header
    header.append(arrow, title);

    // Update item
    updateBtn.onclick = () => {
      let keyInput = el("input", "edit-input"),
        valueInput = el("input", "edit-input"),
        saveBtn = el("button", "save-btn", "Save");
      keyInput.value = key;
      valueInput.value = localStorage.getItem(key);
      saveBtn.onclick = () => {
        let k = keyInput.value.trim(),
          v = valueInput.value.trim();
        if (k && v) {
          localStorage.removeItem(key);
          localStorage.setItem(k, v);
          showItem(currentPage); // Refresh list
        }
      };
      details.innerHTML = "";
      details.append(
        "Key: ",
        keyInput,
        el("br"),
        "Value: ",
        valueInput,
        saveBtn
      );
    };

    // Toggle details open/close
    header.onclick = () => {
      details.classList.toggle("open");
      arrow.classList.toggle("rotate");
    };

    details.append(updateBtn);
    li.append(header, details);
    list.append(li);
  });

  results.append(list);

  // Pagination buttons
  let pagination = el("div", "pagination");
  for (let i = 1; i <= totalPages; i++)
    pagination.append(
      Object.assign(el("button", i === page ? "active-page" : "", i), {
        onclick: () => showItem(i),
      })
    );
  results.append(pagination);
}
