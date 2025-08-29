document.addEventListener("DOMContentLoaded", () => {
  const elementSection = document.querySelector("section");
  const elementTitle = document.querySelector("header > #titles > h2");
  const elementArticleH2 = document.querySelectorAll("section > article > h2");
  const elementArticleP = document.querySelectorAll("section > article > p");
  const elementImgContainer = document.querySelector("footer > #imgContainer");
  const elementButtonFooter = document.querySelector("footer > #buttonFooter button:nth-child(1)");
  const imgUrl =
    "https://media.gettyimages.com/id/1499409337/video/4k-grunge-background.jpg?s=640x640&k=20&c=sAXxjWk2mWr4idB9F8KLy9qf19HZ_CWA5RsJbsDDUPw=";
  elementSection.style.flexDirection = "row";

  function changeTextTitle() {
    elementTitle.innerHTML = "HTML & CSS: Curso práctico avanzado";
  }

  function changeSectionsOrder() {
    if (elementSection.style.flexDirection === "row") {
      elementSection.style.flexDirection = "column";
    } else {
      elementSection.style.flexDirection = "row";
    }
  }
  function changeSectionsColor() {
    elementArticleH2.forEach((h2) => {
      h2.style.color = "#2196f3";
    });
    elementArticleP.forEach((p) => {
      p.style.color = "#4caf50";
    });
  }
  function addImg() {
    const img = document.createElement("img");
    img.src = imgUrl;
    img.style.width = "200px";
    img.style.height = "150px";
    elementImgContainer.appendChild(img);
    elementButtonFooter.disabled = true;
  }

  document.querySelector("#buttonsHeader button:nth-child(3)").onclick = changeTextTitle;
  document.querySelector("#buttonsHeader button:nth-child(1)").onclick = changeSectionsOrder;
  document.querySelector("#buttonsHeader button:nth-child(2)").onclick = changeSectionsColor;
  document.querySelector("#buttonFooter button:nth-child(1)").onclick = addImg;
});
