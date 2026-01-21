let userInfo = [
    {
        "tempId": 252376,
        "name": "Abhishek Kumar",
        "email": "akd.kr53@gmail.com",
        "address": "flat no F, 74, 2nd Cross Rd, Rahul Residency",
        "address2": "Chennappa Layout, Chinnapanna Halli, Bengaluru",
        "city": "BENGALURU",
        "zip": "560037"
    }
];

const userTableBody = document.getElementById("user-table-body");
const form = document.getElementById("user-details");
const closeModalButton = document.getElementById("close-modal-button");

// Generate temporary id of 6 digit;
const tempId = () => Math.floor(100000 + Math.random() * 900000);


// function to initilize the popover if we are adding the new row in the table
function initPopovers() {
  document
    .querySelectorAll('[data-bs-toggle="popover"]')
    .forEach(el => {
      if (!bootstrap.Popover.getInstance(el)) {
        new bootstrap.Popover(el,{
            html: true,
            trigger: 'focus'
        });
      }
    });
}

// update the table with latest value of userInfo;
function updateTable(){
    userTableBody.innerHTML = "";
    if(userInfo.length === 0){
        userTableBody.innerHTML = `<tr>
        <td colspan="8" class="text-center text-muted py-5">
          No User details to show
        </td>
        </tr>`
        return;
    }
    
    //create new row data if userInfo has value
    userInfo.forEach((object, index)=>{
          const row = document.createElement("tr");
    
    row.innerHTML = `
      <td class="px-2"><div
      class="text-truncate"
      data-bs-toggle="tooltip"
      data-bs-trigger:"hover focus"
      data-bs-placement="top"
      title="${object.name}">${object.name}</div></td>

      <td class="px-2"><div
      class="text-truncate"
      data-bs-toggle="tooltip"
      data-bs-trigger:"hover focus"
      data-bs-placement="top"
      title="${object.email}">${object.email}</div></td>

      <td class="px-2"><div
      class="text-truncate"
      data-bs-toggle="tooltip"
      data-bs-trigger:"hover focus"
      data-bs-placement="top"
      title="${object.address}">${object.address}</div></td>

      <td class="px-2"><div
      class="text-truncate"
      data-bs-toggle="tooltip"
      data-bs-trigger:"hover focus"
      data-bs-placement="top"
      title="${object.address2}">${object.address2}</div></td>

      <td class="px-2"><div
      class="text-truncate"
      data-bs-toggle="tooltip"
      data-bs-trigger:"hover focus"
      data-bs-placement="top"
      title="${object.city}">${object.city}</div></td>

      <td class="px-2">${object.zip}</td>
      <td class="px-2"><button 
      type="button" 
      class="border-0 bg-transparent text-dark popover-dismiss" 
      data-bs-container="body" 
      data-bs-toggle="popover" 
      data-bs-placement="left"
      data-bs-html ="true"
      data-bs-content='<div class="d-flex gap-1">
        <a href="#${object?.tempId}" class="text-decoration-none bg-success text-white px-2 py-1 mark-done-btn" style="text-decoration:none; cursor:pointer">Mark as done</a>
        <a href="#${object?.tempId}" class="text-decoration-none bg-danger text-white px-2 py-1 delete-btn" style="text-decoration:none; cursor:pointer">Delete</a>
      </div>'>
       <span class="mb-0 d-flex align-items-center"><i class="fa-solid fa-ellipsis"></i></span>
      </button></td>

      <td class="px-2" style="width:39px;">${object?.isMarked ? `<span class="bg-success text-white rounded-circle" style="width:15px; height:15px; padding:2px 4px;"><i class="fa-solid fa-check"></i></span>`:"<p padding:8px> </p>"}</td>
    `
    userTableBody.append(row); 
    });
    initPopovers();
};

//calling the function if to check if we have the data or not initally;
updateTable();

// delete the record
const deleteRecord = (id)=>{
    const index = userInfo.findIndex(obj => obj.tempId === id);
    if (index !== -1) {
        userInfo.splice(index, 1); // remove the object
    }
    updateTable();
}

//if the form will be summited then the callback will run
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const data = {
    tempId: tempId(),
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    address: document.getElementById("address").value,
    address2: document.getElementById("address2").value,
    city: document.getElementById("city").value,
    zip: document.getElementById("zip").value
  };

  // Adding the data to the top of the array;
  userInfo.unshift(data);

  updateTable();
  // Closing the modal on submit;
  closeModalButton.click();

  // Resetting the form after closing the modal and updating the array;
  form.reset();
});

//if we are clicking in document body then cheking if it is delete btn or mark as done button or not
document.body.addEventListener("click", (e) => {
  if (e.target.closest(".delete-btn")) {
    const id = Number(e.target.closest(".delete-btn").href?.split("#")[1]);
    deleteRecord(id);
  }

  if (e.target.closest(".mark-done-btn")) {
    const id = Number(e.target.closest(".mark-done-btn").href?.split("#")[1]);
    console.log("Mark as done:", id);
    
    const modalEl = document.getElementById("markDoneBackdrop");
    const modal = new bootstrap.Modal(modalEl);
    modal.show();
    const markAsDoneData = userInfo?.map(object=> {
      if(Number(object.tempId) === Number(id)){
        return ({...object , isMarked:true});
      }
      return object;
      });
    userInfo = markAsDoneData;
    updateTable(); 
    // Optional: you can store the `id` in modal for later use
    modalEl.dataset.currentId = id;
  }

});

// to show the full message in tooltip if on hover of the content in row data
document.addEventListener('DOMContentLoaded', function () {
    const tooltipTriggerList = [].slice.call(
      document.querySelectorAll('[data-bs-toggle="tooltip"]')
    );

    tooltipTriggerList.forEach(function (tooltipTriggerEl) {
      new bootstrap.Tooltip(tooltipTriggerEl);
    });
});


