let movieNameref = document.getElementById("movie-name");
let searchBtn = document.getElementById("search-btn");
let result = document.getElementById("result");

//apni real OMDB API key yaha daalo
let key = "52db6034";

function getMovie() {
    let movieName = movieNameref.value.trim();

    if (movieName === "") {
        result.innerHTML = `<h3 class="msg">Please Enter A Movie Name</h3>`;
        return;
    }

    result.innerHTML = `<h3 class="msg">Searching...</h3>`;

    let url = `https://www.omdbapi.com/?t=${encodeURIComponent(movieName)}&apikey=${key}`;

    fetch(url)
        .then(res => res.json())
        .then(data => {

            if (data.Response === "True") {

                let poster = data.Poster !== "N/A"
                    ? data.Poster
                    : "no-image.png";

                result.innerHTML = `
                <div class="info">
                    <img src="${poster}" class="poster">
                    <div>
                        <h2>${data.Title}</h2>

                        <div class="ratings">
                            <img src="star-icon.svg">
                            <h4>${data.imdbRating}</h4>
                        </div>

                        <div class="details">
                            <span>${data.Rated}</span>
                            <span>${data.Year}</span>
                            <span>${data.Runtime}</span>
                        </div>

                        <div class="genre">
                            ${data.Genre.split(",").map(g => `<div>${g.trim()}</div>`).join("")}
                        </div>
                    </div>
                </div>

                <h3>Plot:</h3>
                <p>${data.Plot}</p>

                <h3>Actors:</h3>
                <p>${data.Actors}</p>
                `;
            } else {
                result.innerHTML = `<h3 class="msg">${data.Error}</h3>`;
            }
        })
        .catch(() => {
            result.innerHTML = `<h3 class="msg">Something went wrong</h3>`;
        });
}

searchBtn.addEventListener("click", getMovie);

// Enter key support
movieNameref.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        getMovie();
    }
});
