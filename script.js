// selectors 

const form = document.querySelector("form");
const input = document.querySelector("input");
const button = document.querySelector("button");

const profileContainer = document.querySelector(".profile__container");

const card = document.querySelector(".card");

const img = document.querySelector(".img__container img");

const usernameDisplay = document.querySelector(".username");
const nameDisplay = document.querySelector(".name");
const locationDisplay = document.querySelector(".location");
const bioDisplay = document.querySelector(".bio");
const dateJoinedDisplay = document.querySelector(".date__joined");
const followersDisplay = document.querySelector(".followers");

const repoUrl = document.querySelector(".repo__url");





async function getData(username) {
    let url = `https://api.github.com/users/${username}`;
  try {
    const response =  await fetch(url);
    if (!response.ok) {
        throw new Error("Fetch failed");
    }

    const data = await response.json();

    renderData(data);
  } catch (err) {
    console.error(err);
  }
}


function renderData(data){

    profileContainer.innerHTML = `
    <div class="card">
                <div class="img__container">
                    <img src="${data.avatar_url}" alt="">
                </div>

                <div class="username">@${data.login}</div>
                <div class="name">${data.name}</div>
                <div class="location">${data.location}</div>
                <div class="bio">${data.bio}</div>

                <div class="repo"><a href="${data.repos_url}" class="repo__url">Repo</a></div>
            </div>
    `
}

form.addEventListener("submit", function(e){
    e.preventDefault();

    const username = input.value.trim();

    if(username){
        getData(username)
    }
});
