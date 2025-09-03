const fileInput = document.getElementById("fileInput");
const previewSection = document.getElementById("previewSection");
const photoUploadBtn = document.getElementById("photoUpload");
const videoUploadBtn = document.getElementById("videoUpload");

photoUploadBtn.addEventListener("click", () => {
  fileInput.accept = "image/*";
  fileInput.click();
});

videoUploadBtn.addEventListener("click", () => {
  fileInput.accept = "video/*";
  fileInput.click();
});

fileInput.addEventListener("change", (event) => {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();

  reader.onload = function (e) {
    if (file.type.startsWith("image/")) {
      previewSection.innerHTML = `<img src="${e.target.result}" alt="Uploaded Image" />`;
    } else if (file.type.startsWith("video/")) {
      previewSection.innerHTML = `<video controls src="${e.target.result}"></video>`;
    }
  };

  reader.readAsDataURL(file);
});
