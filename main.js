const galleryItems = [
  {
    preview:
      "https://cdn.pixabay.com/photo/2019/05/14/16/43/himilayan-blue-poppy-4202825__340.jpg",
    original:
      "https://cdn.pixabay.com/photo/2019/05/14/16/43/himilayan-blue-poppy-4202825_1280.jpg",
    description: "Hokkaido Flower",
  },
  {
    preview:
      "https://cdn.pixabay.com/photo/2019/05/14/22/05/container-4203677__340.jpg",
    original:
      "https://cdn.pixabay.com/photo/2019/05/14/22/05/container-4203677_1280.jpg",
    description: "Container Haulage Freight",
  },
  {
    preview:
      "https://cdn.pixabay.com/photo/2019/05/16/09/47/beach-4206785__340.jpg",
    original:
      "https://cdn.pixabay.com/photo/2019/05/16/09/47/beach-4206785_1280.jpg",
    description: "Aerial Beach View",
  },
  {
    preview:
      "https://cdn.pixabay.com/photo/2016/11/18/16/19/flowers-1835619__340.jpg",
    original:
      "https://cdn.pixabay.com/photo/2016/11/18/16/19/flowers-1835619_1280.jpg",
    description: "Flower Blooms",
  },
  {
    preview:
      "https://cdn.pixabay.com/photo/2018/09/13/10/36/mountains-3674334__340.jpg",
    original:
      "https://cdn.pixabay.com/photo/2018/09/13/10/36/mountains-3674334_1280.jpg",
    description: "Alpine Mountains",
  },
  {
    preview:
      "https://cdn.pixabay.com/photo/2019/05/16/23/04/landscape-4208571__340.jpg",
    original:
      "https://cdn.pixabay.com/photo/2019/05/16/23/04/landscape-4208571_1280.jpg",
    description: "Mountain Lake Sailing",
  },
  {
    preview:
      "https://cdn.pixabay.com/photo/2019/05/17/09/27/the-alps-4209272__340.jpg",
    original:
      "https://cdn.pixabay.com/photo/2019/05/17/09/27/the-alps-4209272_1280.jpg",
    description: "Alpine Spring Meadows",
  },
  {
    preview:
      "https://cdn.pixabay.com/photo/2019/05/16/21/10/landscape-4208255__340.jpg",
    original:
      "https://cdn.pixabay.com/photo/2019/05/16/21/10/landscape-4208255_1280.jpg",
    description: "Nature Landscape",
  },
  {
    preview:
      "https://cdn.pixabay.com/photo/2019/05/17/04/35/lighthouse-4208843__340.jpg",
    original:
      "https://cdn.pixabay.com/photo/2019/05/17/04/35/lighthouse-4208843_1280.jpg",
    description: "Lighthouse Coast Sea",
  },
];

// console.log(galleryItems);

// for (let i = 0; i < galleryItems.length; i ++) {
//     console.log(galleryItems[i]);

// }

const galleryUl = document.querySelector(".gallery");
const closeBtn = document.querySelector(".closeBtn");
const back = document.querySelector(".blur");
const ordered = document.querySelector(".ordered");
// console.log('js works');
let arrayImgs = [];

galleryItems.forEach((obj) => {
  arrayImgs.push(
    `<li><img class="imgIn" src="${obj.preview}" alt="${obj.description}"></li>`
  );
});
galleryUl.innerHTML = arrayImgs.join("");

// const tryw = document.querySelector('.qwert');

galleryUl.addEventListener("click", (event) => {
  const target = event.target;
//   if (target.getAttribute("alt") === "Hokkaido Flower") {
//     target.setAttribute(
//       "src",
//       "https://cdn.pixabay.com/photo/2019/05/14/16/43/himilayan-blue-poppy-4202825_1280.jpg"
//     );
//     target.classList.add("ordered");
//     document.body.style.overflow = "hidden";
//     back.style.display = "block";
//     closeBtn.style.display = "block";
//   }

//   closeBtn.addEventListener("click", (event) => {
//     document.body.style.overflow = "visible";
//     back.style.display = "none";
//     closeBtn.style.display = "none";
//     target.setAttribute(
//       "src",
//       "https://cdn.pixabay.com/photo/2019/05/14/16/43/himilayan-blue-poppy-4202825__340.jpg"
//     );
//     target.classList.remove("ordered");
//   });

let linkOriginal;
let linkPreview;
  galleryItems.forEach(obj => {
    if (obj.description === target.getAttribute("alt")) {
        target.setAttribute(
      "src",
      `${obj.original}`
    );
    linkOriginal = obj.original;
    linkPreview = obj.preview;
    target.classList.add("ordered");
    document.body.style.overflow = "hidden";
    back.style.display = "block";
    closeBtn.style.display = "block";
    }

      closeBtn.addEventListener("click", (event) => {
    document.body.style.overflow = "visible";
    back.style.display = "none";
    closeBtn.style.display = "none";
    target.setAttribute(
      "src",
      `${linkPreview}`
    );
    console.log(linkPreview);
    
    target.classList.remove("ordered");
  });
    
  })
});

// const download = document.querySelector(".download");

// download.addEventListener("click", (event) => {
//   event.preventDefault();
//   let arrayImgs = [];

//   console.log(arrayImgs);

// });

// //         <li><img src="" alt=""></li>
// // let arrayImgs = [];
// galleryItems.forEach((img) => {
//   arrayImgs.push(
//     `<li><img class="imgIn" src="${img.preview}" alt="${img.description}"></li>`
//   );
//   console.log("it works");
// });

// const ulGallery = document.querySelector(".js-gallery");

// ulGallery.innerHTML = arrayImgs.join("");

// ulGallery.addEventListener("click", (event) => {});
