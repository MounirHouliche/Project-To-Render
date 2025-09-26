const folderInput = document.getElementById("folderInput");
const fileList = document.getElementById("fileList");
const statusEl = document.getElementById("status");
const folderForm = document.getElementById("folderForm");

// Show the files selected (with their relative paths)
folderInput.addEventListener("change", () => {
  fileList.innerHTML = "";
  const files = Array.from(folderInput.files || []);
  if (!files.length) {
    statusEl.textContent = "No folder selected.";
    return;
  }
  statusEl.textContent = `Selected ${files.length} files.`;
  files.forEach((file) => {
    const li = document.createElement("li");
    // webkitRelativePath preserves folder structure
    li.textContent = file.webkitRelativePath || file.name;
    fileList.appendChild(li);
  });
});

// Prevent submit for now (we'll wire the upload in the next step)
folderForm.addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Great! Folder captured. Next step: send to server.");
});
