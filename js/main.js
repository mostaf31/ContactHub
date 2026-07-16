var contactNameInput = document.getElementById("fullName");
var contactNumberInput = document.getElementById("phoneNumber");
var contactEmailInput = document.getElementById("emailAddress");
var contactAddressInput = document.getElementById("Address");
var contactGroupInput = document.getElementById("Group");
var contactNotesInput = document.getElementById("Notes");
var contactImageInput = document.getElementById("change-photo");
var contactFavInput = document.getElementById("fav");
var contactEmargInput = document.getElementById("emarg");
var saveContactBtn = document.getElementById("saveBtn");
var updateContactBtn = document.getElementById("updateBtn");
var searchInput = document.getElementById("searchInput");
addContactBtn = document.getElementById("addBtn");
const modalElement = document.getElementById("staticBackdrop");
var contactList = [];
if (localStorage.getItem("contacts")) {
  contactList = JSON.parse(localStorage.getItem("contacts"));
  displayContacts();
}
function eventListeners() {
  saveContactBtn.addEventListener("click", createContact);
  updateContactBtn.addEventListener("click", updateContact);
  contactNameInput.addEventListener("input", validateName);
  contactNumberInput.addEventListener("input", validatePhone);
  contactEmailInput.addEventListener("input", validateEmail);
  contactAddressInput.addEventListener("input", validateAddress);
  addContactBtn.addEventListener("click", function () {
    updateContactBtn.classList.replace("d-block", "d-none");
    saveContactBtn.classList.replace("d-none", "d-block");
  });
  modalElement.addEventListener("hidden.bs.modal", function () {
    clearForm();
  });

  searchInput.addEventListener("input", function () {
    searchContacts(searchInput);
  });
}
eventListeners();
function validateName() {
  var regex = /^[A-Za-z ]{3,30}$/;
  if (regex.test(contactNameInput.value)) {
    contactNameInput.classList.remove("is-invalid");
    contactNameInput.classList.add("is-valid");
    return true;
  } else {
    contactNameInput.classList.remove("is-valid");
    contactNameInput.classList.add("is-invalid");
    return false;
  }
}
function validatePhone() {
  var regex = /^01[0125][0-9]{8}$/;

  if (regex.test(contactNumberInput.value)) {
    contactNumberInput.classList.remove("is-invalid");
    contactNumberInput.classList.add("is-valid");
    return true;
  } else {
    contactNumberInput.classList.remove("is-valid");
    contactNumberInput.classList.add("is-invalid");
    return false;
  }
}
function validateEmail() {
  var regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (regex.test(contactEmailInput.value)) {
    contactEmailInput.classList.remove("is-invalid");
    contactEmailInput.classList.add("is-valid");
    return true;
  } else {
    contactEmailInput.classList.remove("is-valid");
    contactEmailInput.classList.add("is-invalid");
    return false;
  }
}
function validateAddress() {
  if (contactAddressInput.value.trim().length >= 5) {
    contactAddressInput.classList.remove("is-invalid");
    contactAddressInput.classList.add("is-valid");
    return true;
  } else {
    contactAddressInput.classList.remove("is-valid");
    contactAddressInput.classList.add("is-invalid");
    return false;
  }
}

function validateForm() {
  return (
    validateName() && validatePhone() && validateEmail() && validateAddress()
  );
}
function createContact() {
  if (!validateForm()) {
    return;
  }
  const contact = {
    name: contactNameInput.value,
    number: contactNumberInput.value,
    email: contactEmailInput.value,
    address: contactAddressInput.value,
    group: contactGroupInput.value,
    notes: contactNotesInput.value,
    image: contactImageInput.value,
    isFavorite: contactFavInput.checked,
    isEmergency: contactEmargInput.checked,
  };
  contactList.push(contact);
  localStorage.setItem("contacts", JSON.stringify(contactList));
  displayContacts();
  const modal = bootstrap.Modal.getInstance(
    document.getElementById("staticBackdrop"),
  );
  modal.hide();
}

function clearForm() {
  contactNameInput.value = "";
  contactNumberInput.value = "";
  contactEmailInput.value = "";
  contactAddressInput.value = "";
  contactGroupInput.selectedIndex = 0;
  contactNotesInput.value = "";
  contactFavInput.checked = false;
  contactEmargInput.checked = false;

  contactNameInput.classList.remove("is-valid", "is-invalid");
  contactNumberInput.classList.remove("is-valid", "is-invalid");
  contactEmailInput.classList.remove("is-valid", "is-invalid");
  contactAddressInput.classList.remove("is-valid", "is-invalid");
}

function displayContacts() {
  var contacts = "";
  for (var i = 0; i < contactList.length; i++) {
    contacts += `<div class="contact-card col-12 col-sm-6 p-2">
                            <div class="inner p-3 shadow rounded-4">
                                <div>
                                    <div class="d-flex gap-3 align-items-start">
                                        <img src="images/contact-image.jpg" alt="contact image"
                                            class="rounded-4 col-12">
                                        <div>
                                            <h3 class="fs-5">${contactList[i].name}</h3>
                                            <div class="d-flex align-items-center gap-2">
                                                <div class="bg-primary bg-opacity-10 py-1 px-2 fit-content rounded-3">
                                                    <i class="fa-solid fa-phone text-primary small"></i>
                                                </div>
                                                <span class="text-secondary fw-medium">${contactList[i].number}</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="pt-2 d-flex align-items-center gap-2">
                                        <div class="bg-main p-1 px-2 rounded-2 fit-content">
                                            <i class="fa-solid fa-envelope text-purple small"></i>
                                        </div>
                                        <span class="text-secondary">${contactList[i].email}</span>
                                    </div>
                                    <div class="pt-2 d-flex align-items-center gap-2">
                                        <div class="bg-success bg-opacity-10 p-1 px-2 rounded-2 fit-content">
                                            <i class="fa-solid fa-location-dot text-success small"></i>
                                        </div>
                                        <span class="text-secondary">${contactList[i].address}</span>
                                    </div>
                                    <div class="py-3">
                                        <div class="bg-main p-1 px-2 rounded-2 fit-content">
                                            <span class="small text-purple">${contactList[i].group}</span>
                                        </div>
                                    </div>
                                </div>
                                <div class="border-top border-1 border-secondary border-opacity-10 pt-3">
                                    <div class="d-flex align-items-center justify-content-between">
                                        <div class="d-flex gap-3">
                                            <div class="bg-success bg-opacity-10 py-1 px-2 rounded-2 fit-content">
                                                <i class="fa-solid fa-phone text-success small"></i>
                                            </div>
                                            <div class="bg-main bg-opacity-10 py-1 px-2 rounded-2 fit-content">
                                                <i class="fa-solid fa-envelope text-purple small"></i>
                                            </div>
                                        </div>
                                        <div class="d-flex gap-3 align-items-center">
                                            <button onclick="toggleFavorite(${i})" class="border-0 bg-transparent "><i
                                                    class="fa-regular fa-star text-secondary fav-check "></i></button>
                                            <button onclick="toggleEmergency(${i})" class="border-0 bg-transparent"><i
                                                    class="fa-regular fa-heart text-secondary emergency-check"></i></button>
                                            <button onclick="preEditContact(${i})" class="border-0 bg-transparent"><i
                                                    class="fa-solid fa-pen text-secondary"></i></button>
                                            <button onclick="deleteContact(${i})" class="border-0 bg-transparent"><i
                                                    class="fa-solid fa-trash text-secondary"></i></button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                `;
  }
  document.getElementById("contacts").innerHTML = contacts;
  document.getElementById("total").innerHTML = contactList.length;
  displayfav();
  displayEmergency();
}

function displayfav() {
  var stars = document.querySelectorAll(".fav-check");
  var favoriteContacts = "";
  for (var i = 0; i < contactList.length; i++) {
    if (contactList[i].isFavorite) {
      stars[i].classList.remove("fa-regular", "text-secondary");
      stars[i].classList.add("fa-solid", "text-warning");
      favoriteContacts += `<div
                                        class="contact p-2 d-flex align-items-center justify-content-between gap-2 rounded-3">
                                        <img src="images/contact-image.jpg" alt="favorite image" class="rounded-2">
                                        <div class="contact-info me-auto">
                                            <h6 class="small fw-medium m-0">${contactList[i].name}</h6>
                                            <p class="text-secondary m-0">${contactList[i].number}</p>
                                        </div>
                                        <div
                                            class="call-bg bg-success bg-opacity-25 rounded-2 d-flex align-items-center justify-content-center">
                                            <i class="fa-solid fa-phone text-success"></i>
                                        </div>
                                    </div>`;
    }
  }
  document.getElementById("favorite").innerHTML = favoriteContacts;
  document.getElementById("favorite-count").innerHTML = contactList.filter(
    (contact) => contact.isFavorite,
  ).length;
}

function displayEmergency() {
  var emergency = document.querySelectorAll(".emergency-check");
  var emergencyContacts = "";
  for (var i = 0; i < contactList.length; i++) {
    if (contactList[i].isEmergency) {
      emergency[i].classList.remove("fa-regular", "text-secondary");
      emergency[i].classList.add("fa-solid", "text-danger");
      emergencyContacts += `<div
                                        class="contact p-2 d-flex align-items-center justify-content-between gap-2 rounded-3">
                                        <img src="images/contact-image.jpg" alt="favorite image" class="rounded-2">
                                        <div class="contact-info me-auto">
                                            <h6 class="small fw-medium m-0">${contactList[i].name}</h6>
                                            <p class="text-secondary m-0">${contactList[i].number}</p>
                                        </div>
                                        <div
                                            class="call-bg bg-success bg-opacity-25 rounded-2 d-flex align-items-center justify-content-center">
                                            <i class="fa-solid fa-phone text-success"></i>
                                        </div>
                                    </div>`;
    }
  }
  document.getElementById("emarj").innerHTML = emergencyContacts;
  document.getElementById("Emar-count").innerHTML = contactList.filter(
    (contact) => contact.isEmergency,
  ).length;
}

function deleteContact(index) {
  contactList.splice(index, 1);
  localStorage.setItem("contacts", JSON.stringify(contactList));

  displayContacts();

  Swal.fire({
    title: "Deleted!",
    text: "Contact deleted successfully!",
    icon: "success",
  });
}
var currntIndex;
function preEditContact(index) {
  currntIndex = index;
  const modal = new bootstrap.Modal(document.getElementById("staticBackdrop"));
  modal.show();
  const contact = contactList[index];
  contactNameInput.value = contact.name;
  contactNumberInput.value = contact.number;
  contactEmailInput.value = contact.email;
  contactAddressInput.value = contact.address;
  contactGroupInput.value = contact.group;
  contactNotesInput.value = contact.notes;
  contactImageInput.value = contact.image;
  contactFavInput.checked = contact.isFavorite;
  contactEmargInput.checked = contact.isEmergency;
  saveContactBtn.classList.replace("d-block", "d-none");
  updateContactBtn.classList.replace("d-none", "d-block");
}

function updateContact(currentIndex) {
  if (!validateForm()) {
    return;
  }
  const contact = {
    name: contactNameInput.value,
    number: contactNumberInput.value,
    email: contactEmailInput.value,
    address: contactAddressInput.value,
    group: contactGroupInput.value,
    notes: contactNotesInput.value,
    image: contactImageInput.value,
    isFavorite: contactFavInput.checked,
    isEmergency: contactEmargInput.checked,
  };
  contactList.splice(currntIndex, 1, contact);
  localStorage.setItem("contacts", JSON.stringify(contactList));
  displayContacts();

  const modal = bootstrap.Modal.getInstance(
    document.getElementById("staticBackdrop"),
  );
  modal.hide();
  updateContactBtn.classList.replace("d-block", "d-none");
  saveContactBtn.classList.replace("d-none", "d-block");
  Swal.fire({
    title: "Updated!",
    text: "Contact updated successfully!",
    icon: "success",
  });
}

function toggleFavorite(index) {
  const contact = contactList[index];
  contact.isFavorite = !contact.isFavorite;
  localStorage.setItem("contacts", JSON.stringify(contactList));
  displayContacts();
}

function toggleEmergency(index) {
  const contact = contactList[index];

  contact.isEmergency = !contact.isEmergency;
  localStorage.setItem("contacts", JSON.stringify(contactList));
  displayContacts();
}

function searchContacts(searchInput) {
  var cartona = "";
  for (var i = 0; i < contactList.length; i++) {
    if (
      contactList[i].name
        .toLowerCase()
        .includes(searchInput.value.trim().toLowerCase()) ||
      contactList[i].number.includes(searchInput.value.trim()) ||
      contactList[i].email
        .toLowerCase()
        .includes(searchInput.value.trim().toLowerCase())
    ) {
      cartona += `<div class="contact-card col-12 col-sm-6 p-2">
                            <div class="inner p-3 shadow rounded-4">
                                <div>
                                    <div class="d-flex gap-3 align-items-start">
                                        <img src="images/contact-image.jpg" alt="contact image"
                                            class="rounded-4 col-12">
                                        <div>
                                            <h3 class="fs-5">${contactList[i].name}</h3>
                                            <div class="d-flex align-items-center gap-2">
                                                <div class="bg-primary bg-opacity-10 py-1 px-2 fit-content rounded-3">
                                                    <i class="fa-solid fa-phone text-primary small"></i>
                                                </div>
                                                <span class="text-secondary fw-medium">${contactList[i].number}</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="pt-2 d-flex align-items-center gap-2">
                                        <div class="bg-main p-1 px-2 rounded-2 fit-content">
                                            <i class="fa-solid fa-envelope text-purple small"></i>
                                        </div>
                                        <span class="text-secondary">${contactList[i].email}</span>
                                    </div>
                                    <div class="pt-2 d-flex align-items-center gap-2">
                                        <div class="bg-success bg-opacity-10 p-1 px-2 rounded-2 fit-content">
                                            <i class="fa-solid fa-location-dot text-success small"></i>
                                        </div>
                                        <span class="text-secondary">${contactList[i].address}</span>
                                    </div>
                                    <div class="py-3">
                                        <div class="bg-main p-1 px-2 rounded-2 fit-content">
                                            <span class="small text-purple">${contactList[i].group}</span>
                                        </div>
                                    </div>
                                </div>
                                <div class="border-top border-1 border-secondary border-opacity-10 pt-3">
                                    <div class="d-flex align-items-center justify-content-between">
                                        <div class="d-flex gap-3">
                                            <div class="bg-success bg-opacity-10 py-1 px-2 rounded-2 fit-content">
                                                <i class="fa-solid fa-phone text-success small"></i>
                                            </div>
                                            <div class="bg-main bg-opacity-10 py-1 px-2 rounded-2 fit-content">
                                                <i class="fa-solid fa-envelope text-purple small"></i>
                                            </div>
                                        </div>
                                        <div class="d-flex gap-3 align-items-center">
                                            <button onclick="toggleFavorite(${i})" class="border-0 bg-transparent "><i
                                                    class="fa-regular fa-star text-secondary fav-check "></i></button>
                                            <button onclick="toggleEmergency(${i})" class="border-0 bg-transparent"><i
                                                    class="fa-regular fa-heart text-secondary emergency-check"></i></button>
                                            <button onclick="preEditContact(${i})" class="border-0 bg-transparent"><i
                                                    class="fa-solid fa-pen text-secondary"></i></button>
                                            <button onclick="deleteContact(${i})" class="border-0 bg-transparent"><i
                                                    class="fa-solid fa-trash text-secondary"></i></button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                `;
    }
  }
  document.getElementById("contacts").innerHTML = cartona;
}
