function getPosts(userId){
    let request = new XMLHttpRequest();
    request.open("GET", "https://jsonplaceholder.typicode.com/posts?userId="+userId)
    request.responseType = "json"
    request.send()
    request.onload = (() => {
        if(request.status >= 200 && request.status < 300){
            let posts = request.response
            document.getElementById("posts").innerHTML = ""
            for(post of posts){
                let content = `
                <div id="post">
                    <h3>${post.title}</h3>
                    <h4>${post.title}</h4>
                </div>
                `
                document.getElementById("posts").innerHTML += content;
            }
        }else{
            alert("error")
        }
    })
}

function getUsers(){
    let request = new XMLHttpRequest();
    request.open("GET", "https://jsonplaceholder.typicode.com/users")
    request.responseType = "json"
    request.send()
    request.onload = (() => {
        if(request.status >= 200 && request.status < 300){
            let users = request.response

            document.getElementById("users").innerHTML = ""
            for(user of users){
                let content = `
                <div id="user" onclick="userClicked(${user.id}, this)">
                    <h3>${user.name}</h3>
                    <h3>${user.email}</h3>
                </div>
                `
                document.getElementById("users").innerHTML += content;
            }
        }else{
            alert("error")
        }
    })
}

getPosts(1);
getUsers();

function userClicked(id , element){
    getPosts(id);
    let selectedElement = document.getElementsByClassName("selected")
    for (const element of selectedElement) {
        element.classList.remove("selected")
    }
    element.classList.add("selected");
}