// Q4: Custom Form Builder (Forms + Classes)
class FormBuilder {
  constructor(fields) {
    this.fields = fields;
    this.formId = "dynamicGeneratedForm";
  }

  // Generate form HTML dynamically using innerHTML
  render(container) {
    const fieldsMarkup = this.fields
      .map((field, index) => {
        const fieldName = field.name || field.label.toLowerCase().replace(/\s+/g, "_");
        const inputId = `field_${index}_${fieldName}`;
        return `
          <div style="margin-bottom: 12px;">
            <label for="${inputId}" style="display:block; font-weight:600; margin-bottom:4px;">${field.label}</label>
            <input id="${inputId}" name="${fieldName}" type="${field.type || "text"}" placeholder="${field.placeholder || ""}" style="width:100%; padding:8px; box-sizing:border-box;" />
          </div>
        `;
      })
      .join("");

    container.innerHTML = `
      <form id="${this.formId}">
        ${fieldsMarkup}
        <button type="submit" style="padding:8px 16px; cursor:pointer;">Submit</button>
      </form>
    `;
  }

  // Return all entered field values as a key-value object
  getFormData() {
    const formElement = document.getElementById(this.formId);
    const data = {};
    if (!formElement) return data;

    const inputs = formElement.querySelectorAll("input");
    inputs.forEach((input) => {
      data[input.name] = input.value;
    });
    return data;
  }
}

if (typeof document !== "undefined") {
  const container = document.getElementById("formContainer");
  const output = document.getElementById("output");

  const builder = new FormBuilder([
    { type: "text", label: "Username", placeholder: "Enter username" },
    { type: "email", label: "Email", placeholder: "you@domain.com" },
    { type: "number", label: "Age", placeholder: "21" },
  ]);

  if (container) {
    builder.render(container);
    const formEl = document.getElementById(builder.formId);
    formEl.addEventListener("submit", (e) => {
      e.preventDefault();
      const enteredData = builder.getFormData();
      console.log("Submitted Form Data:", enteredData);
      if (output) {
        output.textContent = JSON.stringify(enteredData, null, 2);
      }
    });
  }
} else {
  console.log("Open q04-custom-form-builder.html in a browser to interact with FormBuilder.");
}
