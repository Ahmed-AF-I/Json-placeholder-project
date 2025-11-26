function getPosts(userId) {
    fetch("https://jsonplaceholder.typicode.com/posts?userId=" + userId)
    .then(response => {
        if (response.ok) {
            return response.json()
        }
    })
    .then(posts => {
        document.getElementById("posts").innerHTML = ""
        for (post of posts) {
            let content = `
            <div id="post">
                <h3>${post.title}</h3>
                <h4>${post.title}</h4>
            </div>
            `
            document.getElementById("posts").innerHTML += content;
        }
    })
}

function getUsers() {
    return new Promise((resolve, reject) => {
        fetch("https://jsonplaceholder.typicode.com/users")
        .then(response => {
            if (response.ok) {
                return response.json()
            }else{
                reject("error with the user request")
            }
        })
        .then(users => {
            document.getElementById("users").innerHTML = ""
            for (user of users) {
                let content = `
                <div id="user" onclick="userClicked(${user.id}, this)">
                    <h3>${user.name}</h3>
                    <h3>${user.email}</h3>
                </div>
                `
                document.getElementById("users").innerHTML += content;
            }
            resolve();
        })
    })   
}

function userClicked(id, element) {
    getPosts(id);
    let selectedElement = document.getElementsByClassName("selected")
    for (const element of selectedElement) {
        element.classList.remove("selected")
    }
    element.classList.add("selected");
}

getUsers()
.then(()=>{getPosts(1);})
.catch((error)=>{console.log(error)})
