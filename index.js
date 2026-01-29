const api = "http://universities.hipolabs.com/search?name=middle";
const elList = document.querySelector(".cards");
const elLoading = document.querySelector(".Loading");
const elSearch = document.querySelector(".search");

const getUniversity = async (url) => {
  try {
    elLoading.classList.remove("none");

    const response = await fetch(url);
    const data = await response.json();

    showUniversity(data);
  } catch (error) {
    console.error(error);
  }
};

elSearch.addEventListener("input", (e) => {
  elList.innerHTML = "";
  const inputValue = e.target.value.trim();

  if (inputValue) {
    getUniversity(
      `http://universities.hipolabs.com/search?name=middle&country=${inputValue}`,
    );
  }
});

getUniversity(api);

function showUniversity(data) {
  elLoading.classList.add("none");
  elList.innerHTML = "";

  if (!data[0]) {
    elList.innerHTML = "Universitiy not found";
  } else {
    data.forEach((data) => {
      const { name, country, alpha_two_code, domains, web_pages } = data;

      elList.innerHTML += ` <div class="card">
            <p><i class="ri-school-fill icon"></i></p>
            <h2 class="name">${name}</h2>
            <p class="country"><strong>Country:</strong> ${country}</p>
            <p class="code"><strong>Code:</strong> ${alpha_two_code}</p>
            <p class="domain"><strong>Domain:</strong> ${domains}</p>
            <a href="${web_pages}" target="_blank" class="web__pages"
              >Visit Website</a
            >
          </div>
        </div>`;
    });
  }
}
