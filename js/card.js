// DOM elementlərini seçirik
const addCartTitle = document.getElementById("addCart"); // Başlıq (əlavə/redaktə)
const categoryInput = document.getElementById("categoryOpt");
const titleInput = document.getElementById("titleInput");
const descriptionArea = document.getElementById("descriptionArea");
const colorInput = document.getElementById("colorInp");
const addBtn = document.getElementById("addBtn");
const cardContent = document.getElementById("cardContent");

// Redaktə üçün dəyişənlər
let isEditing = false; // Hazırda redaktə edirikmi?
let currentCardId = null; // Hansı kart redaktə olunur?

// Hər karta unikal ID vermək üçün sayaç
let cardIdCounter = 0;

// Əlavə et / Yenilə düyməsinə klik
addBtn.addEventListener("click", () => {
  // Girişləri yoxlayırıq
  const category = categoryInput.value.trim();
  const title = titleInput.value.trim();
  const description = descriptionArea.value.trim();
  const bgColor = colorInput.value;

  // Əgər hər hansı sahə boşdursa, dayandır
  if (!category || !title || !description) {
    alert("Bütün sahələri doldurun!");
    return;
  }

  if (isEditing) {
    // 🔁 Redaktə rejimindəyik
    const cardToUpdate = document.querySelector(`[data-id="${currentCardId}"]`);
    if (cardToUpdate) {
      // Kartın məlumatlarını yenilə
      cardToUpdate.querySelector(".card__category").textContent = category;
      cardToUpdate.querySelector(".card__title").textContent = title;
      cardToUpdate.querySelector(".card__description").textContent = description;
      cardToUpdate.style.backgroundColor = bgColor;

      // Formanı sıfırla
      resetForm();
    }
  } else {
    // ➕ Yeni kart əlavə edirik
    const newCardId = cardIdCounter++;
    const cardElement = createCard(newCardId, category, title, description, bgColor);
    cardContent.appendChild(cardElement);
  }
});

// Kart yaradıcı funksiya
function createCard(id, category, title, description, bgColor) {
  // Yeni div yaradırıq
  const card = document.createElement("div");
  card.className = "card";
  card.setAttribute("data-id", id); // Unikal ID-ni atribut kimi saxlayırıq
  card.style.backgroundColor = bgColor;

  // Kateqoriya etiketi
  const categoryEl = document.createElement("span");
  categoryEl.className = "card__category";
  categoryEl.textContent = category;

  // Başlıq
  const titleEl = document.createElement("h2");
  titleEl.className = "card__title";
  titleEl.textContent = title;

  // Məzmun
  const descEl = document.createElement("p");
  descEl.className = "card__description";
  descEl.textContent = description;

  // Düymələr konteyneri
  const btnContainer = document.createElement("div");
  btnContainer.className = "card__buttons";

  // Redaktə düyməsi
  const editBtn = document.createElement("button");
  editBtn.className = "edit-btn";
  editBtn.innerHTML = '<i class="ri-edit-line"></i>'; // Remix Icon
  editBtn.addEventListener("click", () => editCard(id, category, title, description, bgColor));

  // Sil düyməsi
  const deleteBtn = document.createElement("button");
  deleteBtn.className = "delete-btn";
  deleteBtn.innerHTML = '<i class="ri-delete-bin-line"></i>';
  deleteBtn.addEventListener("click", () => deleteCard(id));

  // Düymələri konteynerə əlavə et
  btnContainer.appendChild(editBtn);
  btnContainer.appendChild(deleteBtn);

  // Bütün elementləri karta əlavə et
  card.appendChild(categoryEl);
  card.appendChild(titleEl);
  card.appendChild(descEl);
  card.appendChild(btnContainer);

  return card;
}

// Kartı redaktə et
function editCard(id, category, title, description, bgColor) {
  // Forma məlumatları doldur
  categoryInput.value = category;
  titleInput.value = title;
  descriptionArea.value = description;
  colorInput.value = bgColor;

  // Rejimi dəyiş
  isEditing = true;
  currentCardId = id;

  // Başlıq və düyməni yenilə
  addCartTitle.textContent = "✏️ Kartı Yenilə";
  addBtn.textContent = "🔄 Yenilə";
  addBtn.style.backgroundColor = "#3b82f6"; // Mavi
}

// Kartı sil
function deleteCard(id) {
  const cardToDelete = document.querySelector(`[data-id="${id}"]`);
  if (cardToDelete) {
    cardToDelete.remove();
  }
}

// Formanı sıfırla
function resetForm() {
  categoryInput.value = "";
  titleInput.value = "";
  descriptionArea.value = "";
  colorInput.value = "#fef9c3"; // Default rəng

  isEditing = false;
  currentCardId = null;

  addCartTitle.textContent = "➕ Yeni Kart Əlavə Et";
  addBtn.textContent = "✅ Əlavə Et";
  addBtn.style.backgroundColor = "#10b981"; // Yaşıl
}

// Formun sağ üst küncündə "❌" düyməsi əlavə et (UX üçün)
const closeBtn = document.createElement("button");
closeBtn.innerHTML = "❌";
closeBtn.style.position = "absolute";
closeBtn.style.top = "10px";
closeBtn.style.right = "10px";
closeBtn.style.background = "none";
closeBtn.style.border = "none";
closeBtn.style.fontSize = "18px";
closeBtn.style.cursor = "pointer";
closeBtn.style.color = "#ef4444";

closeBtn.addEventListener("click", resetForm);

// Form konteynerinə "position: relative" lazımdır (CSS-də əlavə edəcəyik)
document.querySelector(".container").style.position = "relative";
document.querySelector(".container").appendChild(closeBtn);