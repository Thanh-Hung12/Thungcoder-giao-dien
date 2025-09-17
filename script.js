//đặt tên biến cho isvald
let isValid = [];


let user = [];
//đặt tên biến cho dialog
const userDialog = document.getElementById('userDialog');
//đặt tên biến cho button id=openDialogBtn
const openDialogBtn = document.getElementById('openDialogBtn');

//đặt tên biến cho id=confirmDialog
const confirmDialog = document.getElementById('confirmDialog');
const searchInput = document.getElementById('searchInput');

//tạo sự kiện click cho button openDialogBtn
openDialogBtn.addEventListener('click', () => {
    //hiện dialog
    userDialog.showModal();
});
// đặt tên biến cho id=closeDialogBtn
const closeDialogBtn = document.getElementById('closeDialogBtn');
//tạo sự kiện click cho button closeDialogBtn
closeDialogBtn.addEventListener('click', () => {
    //đóng dialog
    userDialog.close();
});
// đặt tên biến cho id=cancelDialogBtn
const cancelDialogBtn = document.getElementById('cancelDialogBtn');
//tạo sự kiện click cho button cancelDialogBtn
cancelDialogBtn.addEventListener('click', () => {
    //đóng dialog
    userDialog.close();
});
// đặt tên biến cho id=userForm
const userForm = document.getElementById('userForm');
//tạo sự kiện submit cho form userForm
userForm.addEventListener('submit', (e) => {
    //ngăn chặn hành vi mặc định của form
    e.preventDefault();
    // đặt tên biến cho id=fullname
    const fullnameInput = document.getElementById('fullname');
    //đặt tên biến cho id=email
    const emailInput = document.getElementById('email');
    //đặt tên biến cho id=phone
    const phoneInput = document.getElementById('phone');
    //lấy giá trị từ các input fullname email phone
    const fullname = fullnameInput.value.trim();
    const email = emailInput.value.trim();
    const phone = phoneInput.value.trim();
    // log gia trị của fullname
    console.log('Họ và Tên:', fullname);
    //đóng dialog
    // userDialog.close();
    //nếu như name nhỏ hơn 2 ý tự thì sẽ báo
    // đặt tên biến cho id=fullnameError
    const fullnameError = document.getElementById('fullnameError');
    //dặt tên biến cho id=phoneError
    const phoneError = document.getElementById('phoneError');
    //nêu như name nhỏ hơn 2 ý tự thì fullnameError có text = Tên phải có ít nhất 2 ký tự
    if (fullname.length < 2) {
        fullnameError.textContent = 'Tên phải có ít nhất 2 ký tự';
        isValid = false;
    }
    // nếu như phone khác 10 hoặc khác 11 thì phoneError có text = Số điện thoại phải có 10-11 chữ số
    else if (phone.length !== 10 && phone.length !== 11) {
        phoneError.textContent = 'Số điện thoại phải có 10-11 chữ số';
        isValid = false;
    }
    //nếu như isvalid này bằng flase thì sẽ return
    if (!isValid) {
        const newUser = {
            id: Date.now(),
            fullname: fullname,
            email: email,
            phone: phone,
        };
        users.push(newUser);
    }

    //nếu isvalid=true thì tìm vị trí user trong mảng user , cập nhập lại user đó với dữ liệu mới 
    if (isValid) {
        let users = JSON.parse(localStorage.getItem('users')) || [];
        const userIndex = users.findIndex(user => user.fullname === fullname);
        if (userIndex !== -1) {
            users[userIndex] = {
                ...users[userIndex],
                fullname: fullname,
                email: email,
                phone: phone,
            };
        }

    }

    // log newuser

    //đóng dialog
    userDialog.close();
    // luu newuser vào localstorage
    let users = JSON.parse(localStorage.getItem('users')) || [];

    localStorage.setItem('users', JSON.stringify(users));
    // reset form dialog
    userForm.reset();
    loadUsers();




});

//đặt tên biến cho id=user-list
const userList = document.getElementById('user-list');
// tạo function loadUsers để load dữ liệu từ localstorage vào userList
function loadUsers() {
    //lấy dữ liệu từ localstorage 
    let users = JSON.parse(localStorage.getItem('users')) || [];
    //nếu như users.length = 0 thì sẽ hiển thị userEmpty
    const userEmpty = document.getElementById('userEmpty');
    const searchEmpty = document.getElementById('searchEmpty');
    const keyword = document.getElementById("searchInput").value;
    const filtered = users.filter((user) =>
        user.name.toLowerCase().includes(keyword.toLowerCase())
    );

    if (filtered.length === 0) {
        searchEmpty.style.display = 'block';
    }


    if (searchTerm && users.length === 0) {
        searchEmpty.style.display = 'block';
    }
    if (searchTerm && users.length > 0) {
        searchEmpty.style.display = 'none';
    }


    if (users.length === 0) {
        userEmpty.style.display = 'block';
    }
    if (users.length > 0) {
        userEmpty.style.display = 'none';
    }
    //nếu như users.length > 0 thì sẽ hiển thị danh sách người dùng
    userList.innerHTML = users.map(user => `
        <li class="user-management__item">
            <span class="user-management__name">${user.fullname}</span>
            <span class="user-management__email"><strong>Email:</strong> ${user.email}</span>
            <span class="user-management__phone"><strong>Sđt: </strong>${user.phone}</span>
        <div class="user-actions">
            <button class="btn btn-edit" onclick="editUser(${user.id})">Sửa</button>
            <button id="deleteBtn" class="btn btn-danger" onclick="deleteUser(${user.id})">Xóa</button>
          </div>
                </li>
        
    `).join('');
    // đặt tên biến cho id=dialog-user-edit
    const editDialog = document.getElementById('dialog-user-edit');
}
//tạo function deleteUser để xóa người dùng
function deleteUser(userId) {
    //show modal
    confirmDialog.showModal();
    //đặt tên biến cho id=confirmDeleteBtn
    const confirmDeleteBtn = document.getElementById('confirmDeleteBtn');
    //lắng nghe sự kiện click cho button confirmDeleteBtn
    confirmDeleteBtn.onclick = function () {
        //lọc lại mảng user, user nào trùng thì sẽ xóa
        let users = JSON.parse(localStorage.getItem('users')) || [];
        users = users.filter(user => user.id !== userId);
        localStorage.setItem('users', JSON.stringify(users));
        //đóng dialog
        confirmDialog.close();
        loadUsers();
    }
}
//đặt tên biến cho id=userEmpty
const userEmpty = document.getElementById('userEmpty');



//gọi hàm loadUsers để load dữ liệu từ localstorage vào userList
loadUsers();

//đặt tên biến cho id=cancelDeleteBtn
const cancelDeleteBtn = document.getElementById('cancelDeleteBtn');
//xử lý sự kiện click cho button cancelDeleteBtn
cancelDeleteBtn.addEventListener('click', () => {
    //đóng dialog
    confirmDialog.close();
});
//tạo function editUser 
function editUser(userId) {
    isValid = userId;
    const fullnameInput = document.getElementById('fullname');
    //đặt tên biến cho id=email
    const emailInput = document.getElementById('email');
    //đặt tên biến cho id=phone
    const phoneInput = document.getElementById('phone');
    //tạo tên biến cho id=dialogTitle
    const dialogTitle = document.getElementById('dialogTitle');
    //đổi dialogTitle thành "Sửa người dùng"
    dialogTitle.textContent = 'Sửa người dùng';
    // đặt tên cho id=submitDialogBtn
    const submitDialogBtn = document.getElementById('submitDialogBtn');
    //đổi textContent của submitDialogBtn thành "Lưu"
    submitDialogBtn.textContent = 'Lưu';
    // tìm user theo id
    let users = JSON.parse(localStorage.getItem('users')) || [];
    const user = users.find(user => user.id === userId);
    //nếu như tìm thấy user thì đổi dữ liệu Vô full name email phone
    if (user) {
        fullnameInput.value = user.fullname;
        emailInput.value = user.email;
        phoneInput.value = user.phone;
    }
    userDialog.show();
}
//đặt tên biến cho id=searchInput

//lắng nghe sự kiện input cho searchInput
searchInput.addEventListener('input', () => {
    loadUsers();
    //
});







