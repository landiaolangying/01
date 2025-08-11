// 初始化图书馆
let library = [];
// 已借阅图书记录
let borrowedBooks = {};
// 正确的管理名和密码
const CORRECT_USERNAME = "YYHF";
const CORRECT_PASSWORD = "20120622";
// 预留问题及答案
const SECURITY_QUESTION = "YYHF的身份证号码是什么？";
const SECURITY_ANSWER = "430521201206220237";

function login() {
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    if (username === CORRECT_USERNAME && password === CORRECT_PASSWORD) {
        document.getElementById('login-page').style.display = 'none';
        document.getElementById('library-system').style.display = 'block';
    } else {
        alert('管理名或密码错误，请重试。');
    }
}

function addBook() {
    const bookId = parseInt(document.getElementById('book-id').value);
    const title = document.getElementById('book-title').value;
    const author = document.getElementById('book-author').value;
    if (isNaN(bookId)) {
        alert('请输入有效的图书 ID。');
        return;
    }
    for (let book of library) {
        if (book.id === bookId) {
            alert(`图书 ID: ${bookId} 已存在，请选择其他 ID。`);
            return;
        }
    }
    if (title && author) {
        const book = {
            id: bookId,
            title: title,
            author: author,
            isBorrowed: false
        };
        library.push(book);
        alert(`图书《${title}》（作者：${author}），ID: ${bookId} 已添加到图书馆。`);
        document.getElementById('book-id').value = '';
        document.getElementById('book-title').value = '';
        document.getElementById('book-author').value = '';
    } else {
        alert('请输入图书名称和作者。');
    }
}

function searchBook() {
    const title = document.getElementById('search-title').value;
    if (title) {
        let found = false;
        for (let book of library) {
            if (book.title === title) {
                const status = book.isBorrowed ? '已借出' : '可借阅';
                alert(`找到图书《${title}》，作者：${book.author}，ID: ${book.id}，状态：${status}。`);
                found = true;
                break;
            }
        }
        if (!found) {
            alert(`未找到图书《${title}》。`);
        }
        document.getElementById('search-title').value = '';
    } else {
        alert('请输入要查询的图书名称。');
    }
}

function showAllBooks() {
    if (library.length > 0) {
        let bookList = '';
        for (let book of library) {
            const status = book.isBorrowed ? '已借出' : '可借阅';
            bookList += `ID: ${book.id} 《${book.title}》 - ${book.author}，状态：${status}\n`;
        }
        alert(bookList);
    } else {
        alert('图书馆中暂无图书。');
    }
}

function deleteBook() {
    const title = document.getElementById('delete-title').value;
    if (title) {
        let found = false;
        for (let i = 0; i < library.length; i++) {
            if (library[i].title === title) {
                if (library[i].isBorrowed) {
                    alert(`图书《${title}》已被借出，无法删除。`);
                } else {
                    library.splice(i, 1);
                    alert(`图书《${title}》已从图书馆中删除。`);
                }
                found = true;
                break;
            }
        }
        if (!found) {
            alert(`未找到图书《${title}》，无法删除。`);
        }
        document.getElementById('delete-title').value = '';
    } else {
        alert('请输入要删除的图书名称。');
    }
}

function borrowBook() {
    const bookId = parseInt(document.getElementById('borrow-id').value);
    if (isNaN(bookId)) {
        alert('请输入有效的图书 ID。');
        return;
    }
    let found = false;
    for (let book of library) {
        if (book.id === bookId) {
            if (book.isBorrowed) {
                alert(`图书 ID: ${bookId} 《${book.title}》 已被借出。`);
            } else {
                book.isBorrowed = true;
                borrowedBooks[bookId] = book;
                alert(`图书 ID: ${bookId} 《${book.title}》 借阅成功。`);
            }
            found = true;
            break;
        }
    }
    if (!found) {
        alert(`未找到图书 ID: ${bookId}，无法借阅。`);
    }
    document.getElementById('borrow-id').value = '';
}

function checkBorrowStatus() {
    const bookId = parseInt(document.getElementById('check-id').value);
    if (isNaN(bookId)) {
        alert('请输入有效的图书 ID。');
        return;
    }
    let found = false;
    for (let book of library) {
        if (book.id === bookId) {
            const status = book.isBorrowed ? '已借出' : '可借阅';
            alert(`图书 ID: ${bookId} 《${book.title}》 的状态是：${status}。`);
            found = true;
            break;
        }
    }
    if (!found) {
        alert(`未找到图书 ID: ${bookId}。`);
    }
    document.getElementById('check-id').value = '';
}

function returnBook() {
    const bookId = parseInt(document.getElementById('return-id').value);
    if (isNaN(bookId)) {
        alert('请输入有效的图书 ID。');
        return;
    }
    if (borrowedBooks[bookId]) {
        const book = borrowedBooks[bookId];
        book.isBorrowed = false;
        delete borrowedBooks[bookId];
        alert(`图书 ID: ${bookId} 《${book.title}》 归还成功。`);
    } else {
        alert(`图书 ID: ${bookId} 未被借出，无需归还。`);
    }
    document.getElementById('return-id').value = '';
}

function logout() {
    if (confirm('确定要退出登录吗？')) {
        window.location.href = 'https://www.baidu.com';
    }
}

function showForgetPassword() {
    document.getElementById('login-page').style.display = 'none';
    document.getElementById('forget-password-page').style.display = 'block';
}

function checkAnswer() {
    const answer = document.getElementById('security-answer').value;
    if (answer === SECURITY_ANSWER) {
        alert(`您的密码是：${CORRECT_PASSWORD}`);
        document.getElementById('forget-password-page').style.display = 'none';
        document.getElementById('login-page').style.display = 'block';
    } else {
        alert('答案错误，请重试。');
    }
}