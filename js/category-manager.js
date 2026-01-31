// ==========================
// Dữ liệu mẫu
// ==========================
let categories = JSON.parse(localStorage.getItem("categories") || "[]");

// ==========================
// Biến phân trang
// ==========================
const PAGE_SIZE = 5;
let currentPage = 1;
let editIndex = -1; // -1 = thêm mới

// ==========================
// DOM elements
// ==========================
const tbody = document.querySelector(".tbody");
const pagination = document.getElementById("pagination");
const searchInput = document.getElementById("search-name");
const filterStatus = document.getElementById("filter-status");
const sortBy = document.getElementById("sort-by");
const formOverlay = document.getElementById("form-category");
const form = document.getElementById("form");
const formTitle = document.getElementById("form-title");
const btnSubmit = document.getElementById("btn-submit");
const btnAdd = document.getElementById("btn-add");
const btnClose = document.getElementById("btn-close");
const btnCancel = document.getElementById("btn-cancel");
const codeInput = document.getElementById("category-code");
const nameInput = document.getElementById("category-name");

// ==========================
// Render danh sách
// ==========================
function render() {
  // Lọc
  let filtered = categories.filter(cat => {
    return (!filterStatus.value || cat.status === filterStatus.value) &&
           (!searchInput.value || cat.name.toLowerCase().includes(searchInput.value.toLowerCase()));
  });

  // Sắp xếp
  if(sortBy.value === "name-asc") filtered.sort((a,b)=>a.name.localeCompare(b.name));
  if(sortBy.value === "name-desc") filtered.sort((a,b)=>b.name.localeCompare(a.name));
  if(sortBy.value === "time-asc") filtered.sort((a,b)=>a.createdAt - b.createdAt);
  if(sortBy.value === "time-desc") filtered.sort((a,b)=>b.createdAt - b.createdAt);

  // Phân trang
  const totalPage = Math.ceil(filtered.length / PAGE_SIZE);
  if(currentPage > totalPage) currentPage = totalPage || 1;
  const start = (currentPage - 1) * PAGE_SIZE;
  const pageData = filtered.slice(start, start + PAGE_SIZE);

  tbody.innerHTML = pageData.map((cat,i)=>`
    <tr>
      <td>${cat.code}</td>
      <td>${cat.name}</td>
      <td>
        <div class="box-status ${cat.status==='active'?'bg-active':'bg-inactive'}">
          <div class="dot ${cat.status==='active'?'dot-active':'dot-inactive'}"></div>
          <span class="status-text ${cat.status==='active'?'text-active':'text-inactive'}">${cat.status==='active'?'Đang hoạt động':'Ngừng hoạt động'}</span>
        </div>
      </td>
      <td style="width:196px">
        <i class="fa-solid fa-pen" onclick="handleEdit(${categories.indexOf(cat)})"></i>
        <i class="fa-solid fa-trash" onclick="handleDelete(${categories.indexOf(cat)})"></i>
      </td>
    </tr>
  `).join("");

  renderPagination(totalPage);
}

function renderPagination(totalPage) {
  let html = '';
  html += `<button onclick="prevPage()"><i class="fa-solid fa-angle-left"></i></button>`;
  for(let i=1;i<=totalPage;i++){
    html += `<button class="${i===currentPage?'button-active':''}" onclick="gotoPage(${i})">${i}</button>`;
  }
  html += `<button onclick="nextPage()"><i class="fa-solid fa-angle-right"></i></button>`;
  pagination.innerHTML = html;
}

function prevPage(){ if(currentPage>1){ currentPage--; render(); } }
function nextPage(){ if(currentPage*PAGE_SIZE<categories.length){ currentPage++; render(); } }
function gotoPage(page){ currentPage=page; render(); }

// ==========================
// Thêm / sửa danh mục
// ==========================
btnAdd.onclick = () => openForm();
btnClose.onclick = btnCancel.onclick = () => closeForm();

function openForm(edit=-1){
  editIndex = edit;
  formTitle.innerText = editIndex===-1?"Thêm mới danh mục":"Cập nhật danh mục";
  btnSubmit.innerText = editIndex===-1?"Thêm":"Cập nhật";
  if(editIndex>-1){
    codeInput.value = categories[editIndex].code;
    nameInput.value = categories[editIndex].name;
    document.querySelector(`input[name="status"][value="${categories[editIndex].status}"]`).checked = true;
    codeInput.disabled = true;
  } else {
    codeInput.value = '';
    nameInput.value = '';
    document.querySelector(`input[name="status"][value="active"]`).checked = true;
    codeInput.disabled = false;
  }
  formOverlay.style.display = 'flex';
}

function closeForm(){
  formOverlay.style.display = 'none';
}

form.onsubmit = function(e){
  e.preventDefault();
  const code = codeInput.value.trim();
  const name = nameInput.value.trim();
  const status = document.querySelector('input[name="status"]:checked').value;

  if(!code){ alert("Mã danh mục không được để trống"); return; }
  if(!name){ alert("Tên danh mục không được để trống"); return; }
  if(editIndex===-1 && categories.some(c=>c.code===code)){ alert("Mã danh mục đã tồn tại"); return; }
  if(categories.some((c,i)=>i!==editIndex && c.name===name)){ alert("Tên danh mục đã tồn tại"); return; }

  if(editIndex===-1){
    categories.push({code,name,status,createdAt:Date.now()});
    alert("Thêm mới thành công");
  } else {
    categories[editIndex].name
