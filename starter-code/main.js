// do not delete anything from this code, just add stuff!
// this is the skeleton for the fetch function, the code for the card has already been written for you
// create a variable called breedNames and store in it the response of fetching all the names of breeds from the api
// you will have to transform that response (an object) into an array (use Object.keys() method... if you don't know it look for it on MDN :P)
// iterate over breedNames using forEach and this way generating a card for each breedName
// each breedName should then be the card-title of the card and the alt of the image (you will get the images in part 2 of the exercise)
// image src should be empty for now

async function getDogs() {

    const res = await fetch('https://dog.ceo/api/breeds/list/all');
    const { message: breeds } = await res.json();
    const breedNames = Object.keys(breeds);

    // console.log(breedNames);

    const dogs = await Promise.all(
        breedNames.map(async (breed) => {
            const res = await fetch(`https://dog.ceo/api/breed/${breed}/images/random`);
            const { message: img } = await res.json();
            return { breed, img }
        }));

    // console.log(dogs);

    const container = document.querySelector('.container-grid');
    container.innerHTML = dogs.map(({ breed, img }) =>

        `<div class="card" style="max-width: 300px">
            <img class="card-img-top" src=${img} alt=${breed} height="300px" style="object-fit: cover; object-position: center;">
            <div class="card-body">
                <h5 class="card-title">${breed}</h5>
            </div>
        </div>`

    ).join('');
}

getDogs();