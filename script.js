const imageInput = document.getElementById("imageInput");
const gallery = document.getElementById("gallery");

imageInput.addEventListener("change", function () {
  const files = imageInput.files;

  for (let i = 0; i < files.length; i++) {
    const file = files[i];

    const reader = new FileReader();

    reader.onload = function (e) {
      const imageBox = document.createElement("div");
      imageBox.classList.add("image-box");

      const img = document.createElement("img");
      img.src = e.target.result;

      const deleteBtn = document.createElement("button");
      deleteBtn.innerText = "Delete";

      deleteBtn.onclick = function () {
        imageBox.remove();
      };

      imageBox.appendChild(img);
      imageBox.appendChild(deleteBtn);

      gallery.appendChild(imageBox);
    };

    reader.readAsDataURL(file);
  }
});
