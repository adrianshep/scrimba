const recipeContainer = document.querySelector('.recipe');

const timeout = function (s) {
  return new Promise(function (_, reject) {
    setTimeout(function () {
      reject(new Error(`Request took too long! Timeout after ${s} second`));
    }, s * 1000);
  });
};

// NEW API URL (instead of the one shown in the video)
// https://forkify-api.jonas.io

///////////////////////////////////////

// Forkify App

// Project Overview and Planning

// this application is all about searching for recipes and displaying them in the user interface
// enter "pizza" into search field and left sidebar appears with results
// when there are more than ten results, they get divided up into multiple pages with pagination functionality allowing you to move from page to page
// clicking on recipe in sidebar, it displays in center right of page
// cooking time, number of servings, ingredients list, the link to the recipe source page are all displayed
// number of servings desired can be increased and decreased which then revised the quantities in the ingredients list
// we can also bookmark recipes -- click on the bookmark icon and now the recipe appears in the bookmarks panel dropping down from the top nav bar
// clicking on the bookmark icon after the bookmarked recipe is displayed removes it from the bookmarks list
// if there are no bookmarks, clicking on the nav bar bookmark icon will display an alert message of that fact
// we can also add recipes
// click on add recipes button in top nav bar
// pops open a recipe window with fields for recipe data
// additionally, all recipes a user uploads themselves will only be visible to them
// such recipes will have an icon attached to them indicating the user themself created it
// also, when you search a term in the app that is related to the recipe you created, it should return that recipe at the top of the results list
// this is because each recipe is associated with a particular fixed developer API key
// we will understand that by the end of the section

// User Stories
// a description of the app's functionality from a user's perspective
// writing these, we have to put ourselves in the shoes of our users
// all the user storie put together will provide a clear picture of how the whole application is going to work
// based on these stories, we'll be able to implement our app's features
// let's say that we are now the project manager for Forkify and don't yet have the final version of the project
// the first user story could be:
// I want to search for recipes so I can find new ideas for meals
// user story format: as a (type of user), I want to (action) so that (benefit)
// second user story:
// I want to be able to update the number of servings so that I can cook a meal for a different number of people
// third user story:
// I want to be able to bookmarks recipes so that I can review them later
// fourth user story:
// I want to be able to create my own recipes so I have the all organized in the same app
// fifth user story:
// I want to be able to see my bookmarks and own recipes when I come back to the app so I can safely close the app after cooking
// we can now use these user stories to come up with the features that we'll need in the application
// first user story features:
// user wants to search for recipes:
// app should have search functionality -- an input field which will send requests to an API with the searched keywords
// app should display the results with pagination, to make it more user-friendly
// app needs to display the selected recipe with relevant data such as cooking time, servings, and ingredients
// second user story feature:
// app needs functionality that will update the ingredient quantities according to changes made by the user to the number of servings
// third user story feature:
// app needs bookmarking functionality that displays a list of all bookmarked recipes
// fourth user story features:
// app should allow the user to upload their own recipes
// app should automatically bookmark these user recipes
// app should only allow a user to see their own recipes, not those of other users
// this feature could ber implemented in a complex fashion, but we will keep it very simple by associating a user's recipes to an API key
// fifth user story features
// app should be able to store bookmark data in local storage
// app should, whenever the page loads, display all the saved bookmarks in local storage for reading
// we take the above list of unstructured features and put it into a nicely structured flowchart
// this will allow us to plan how the application will work exactly
// to start simply, we will only flowchart the first three features
// as always, we will focus on events
// the first event should be the user searching for a recipe
// when a user searches for a certain recipe, we need to asynchronously load the search results from our API and, once the results are in, we render them in our application
// however, we won't render all the search results as that would be overwhelming
// instead, we will render pagination buttons in order to hide at least part of the search results across other pages
// when a user clicks one of the pagination buttons, it will then render the search results of that page
// it will also render new pagination buttons: if we're on Page 2, the backward button will link to Page 1 search results and the forward button will link to Page 3 results
// finally, we need the logic to display the recipe
// when a user selects a recipe, we need to asynchronously load all the recipe data from the API
// once the data has arrived, we render the recipe to the user interface
// we will do the same whenever the page loads with a recipe ID in the URL
// in both cases, we will load the recipe
// these are the core, most important features of the application:
// searching for recipes, rendering those search results, and rendering the individual recipe selected
// these will take us half the next section to implement
// we will start, however, with only the third feature, the recipe display
// this will allow us to implement some functionality and also play around with the applications a little bit without thinking about the architecture and its rigid structure


// Forkify App: Building a Recipe from API

// structure of project files:
// index.html on its own
// all the rest of the files -- four assets -- are in the src folder
// in the src folder are images, JS, and Sass
// for JS, we have controller.js
// Sass is a better way of writing CSS
// has some nice additional features which make writing CSS for a large scale application a lot easier
// browsers don't understand Sass, so it has to be converted to CSS
// Parcel is going to do that for us
// the rest of the files are images and flowcharts and a small architecture diagram
// open up a new terminal
// we initialize a new project by writing npm init
// this command will create a package .json file
// this project should simply be called Forkify version 1.0.0
// description: Recipe application
// test command, git repository, keywords don't matter
// entry point: index.html
// if you're using Parcel v2, remove entry point line entirely
// author: your name
// set up Parcel in npm scripts with index.html as our entry point:
// scripts: start: "parcel index.html"
// also add our build script, the command we're going to run at the end when we're already building the application:
// scripts: build: "parcel build index.html"
// in some projects, we don't have an html file, in which case the entry point can be a JS file
// it can also be in a different folder -- we can specify all that in the Parcel command
// to run Parcel, we need to install it
// previously, we installed Parcel by writing npm install Parcel as a dev dependency like this:
// $ npm i parcel -D
// this would install the latest version of Parcel available on npm
// however, Parcel 2 is almost ready, so we want to use the beta version of it now so that the full version of Parcel 2 may be used in the future
// if Parcel 2 was already out, we would write:
// $ npm i parcel@2
// as it's just a beta version, we write @next and add it as a dev dependency:
// $ npm i parcel@next -D
// should show up in package.json as:
// devDependencies: parcel: ^2.0.0-beta.x
// wheter beta or not, for this section, Parcel needs to be 2-something
// we start Parcel by running our npm script, npm run start
// the start script in npm is a special one for which you do not need the word run:
// $ npm start
// will call our start script in package.json:
// scripts: start: parcel index.html
// start script is installing Sass, for which we get an error
// we quit the installation with control C
// then:
// $ npm install
// and this will install Sass for us
// if there is still an error with Sass here, try installing Sass using the exact same version number
// $ npm install Sass 1.26.10
// if you're still running into problems with Sass or Parcel, take a look at the FAQ in the GitHub repo
// having run npm start, we now have a modules folder containing many modules
// we also have a distribution folder
// everything is in one folder:
// our index.html, the compiled version of our controller script
// we have an actual CSS files and we can see all our images
// if we take a look at our index.html:
// it has replaced the controller.js in the source
// there is also the SCSS file
// Parcel knows it needs to compile the Sass file to CSS, so it included that file in the distribution folder and replaced the link to the actual final CSS file
// the same is true of all the images:
// Parcel copied all the images to the distribution folder and gave them a new name and replaced their source in the html
// everything we will develop will be in the source folder and only what we then see in the browser will be coming from the distribution folder
// this is the logic of having a module bundler: it takes our raw source code and compiles it into a nice package in a folder ready to ship to browsers
// (if you're using Parcel v2 (NOT beta version), please defer with type="module")

// we can think about our controller and think about making our first API call
// we can open our page by clicking the link in the console
// when we open our developer tools, we have nothing there as we don't yet have any code
// let us log something to the console to see that our Parcel setup is working

// console.log('TEST');

// in the console, we can see that it already built a new version and that TEST appears
// with everything working, let us now make our first API call
// for this project, Jonas developed his own API so that it wouldn't be dependent on any third party services:
// https://forkify-api.jonas.io
// any good API will have documentation; the above is the documentation for the Forkify API version 2
// search terms in this API are limited to those on the list, but should be enough to test the applications
// you can onlh make 100 API requests per hour in order not to overload Jonas's servers
// the API key is what we will need to upload our own recipes
// main URLs or routes of this API:
// to start, we'll focus on the simple one to get one single recipe
// the path of this part of the API is this:
// https://forkify-api.jonas.io/api/v2/recipes/:id
// if we click on the example of a single recipe API in the documentation, we see the keys and corresponding values for it
// https://forkify-api.jonas.io/api/v2/recipes/5ed6604591c37cdc054bc886
// for now, this is the URL we will use in our code to get exactly this recipe into our application
// as always, to make an Ajax request to an API, we use the fetch function
// fetch('https://forkify-api.jonas.io/api/v2/recipes/5ed6604591c37cdc054bc886');
// let's create some function around this, an async function so we can use async await
// let's call it showRecipe
// as always we use a try catch
// and if there is an error, we want to alert that error -- very simple error handling for now
// and now let's await this and store the result in the the res variable, which stand for response
// keep in mind that using the fetch function here will return a promise
// and, since we are in an async function, we can await that promise
// meaning, we will stop the code execution here, which isn't a problem as an async functions only run in the background anyway
// we are not blocking our main thread of execution here
// once we have that result, we then need to convert it to json
// we'll create a data variable and then await the response json
// the json method is available on all the response objects, and a response object is exactly what the fetch function here returns
// we can then call json on that response, which returns another promise which we have to await again
// in the end, we get our data stored to that variable
// call the function and console log the response and the data
// const showRecipe = aysnc function() {
//  try {
//      const res = await fetch('https://forkify-api.jonas.io/api/v2/recipes/5ed6604591c37cdc054bc886');
//         const data = await res.json();
//         console.log(res, data);
//       } catch (err) {
//          alert (err)
//          }
// };
// showRecipe();
// we already have a result:
// first is the response, this returns a response object
// but then we get the status, which is success, and the data itself
// inside of the data, we get the recipe: cooking time, the ID, the ingredients, the publisher, servings, and so forth
// we started by assuming we will have success with our call
// let's try a call with a wrong ID, one that doesn't exist on the server
// in console, we get "bad request"
// in the response, we see ok is set to false
// this is what we're going to use:
// when ok is set to false, it means that there was some kind of error in the fetch
// we can use that to create our own errors
// more from the response: is says "fail"
// also a message of invalid_id and then the ID that we provided
// the API returns a nice error message -- let's use that
// "bad request" is not a very informative error message; it's way better to use the one the API has returned to us
// that is at .message of this object
// we can say if res.ok is false -- if the response is not okay -- then we want to throw a new error
// then we can use the .message property already coming from the data, from the response of the server
// the ok property is stored in the response itself
// let's also provide the status code which is at res.status
// we already get an error alert window because of the catch error that gets thrown in the try block
// let's format the data a bit more nicely
// we want to create a new object based on this object that has better variable names
// we have, for example, these underscores which are very unusual in JS
// let's create a new recipe variable which should be data
// since we have let recipe = data.data.recipe, that is, recipe on both sides, we can use destructuring:
// let {recipe} = data.data
// we used let for the recipe variable so we can create a new recipe object based on it

// 1) Loading recipe
// const showRecipe = aysnc function() {
//  try {
//      const res = await fetch('https://forkify-api.jonas.io/api/v2/recipes/5ed6604591c37cdc054bc886');
//         const data = await res.json();
// 
//         if(!res.ok) throw new Error(`${data.message} (${res.status})`)
// 
//         console.log(res, data);
//         let {recipe} = data.data;
//         recipe = {
//          id: recipe.id,
//          title: recipe.title,
//          publisher: recipe.publisher,
//          sourceUrl: recipe.source_url,
//          image: recipe.image_url,
//          servings: recipe.servings,
//          cookingTime: recipe.cooking_time,
//          ingredients: recipe.ingredients,
//          }
// 
// 2) Rendering recipe
/* const markup = `
            <figure class="recipe__fig">
          <img src="${recipe.image}" alt="${recipe.title}" class="recipe__img" />
          <h1 class="recipe__title">
            <span>${recipe.title}</span>
          </h1>
        </figure>

        <div class="recipe__details">
          <div class="recipe__info">
            <svg class="recipe__info-icon">
              <use href="src/img/icons.svg#icon-clock"></use>
            </svg>
            <span class="recipe__info-data recipe__info-data--minutes">${recipe.cookingTime}</span>
            <span class="recipe__info-text">minutes</span>
          </div>
          <div class="recipe__info">
            <svg class="recipe__info-icon">
              <use href="src/img/icons.svg#icon-users"></use>
            </svg>
            <span class="recipe__info-data recipe__info-data--people">${recipe.servings}</span>
            <span class="recipe__info-text">servings</span>

            <div class="recipe__info-buttons">
              <button class="btn--tiny btn--increase-servings">
                <svg>
                  <use href="src/img/icons.svg#icon-minus-circle"></use>
                </svg>
              </button>
              <button class="btn--tiny btn--increase-servings">
                <svg>
                  <use href="src/img/icons.svg#icon-plus-circle"></use>
                </svg>
              </button>
            </div>
          </div>

          <div class="recipe__user-generated">
            <svg>
              <use href="src/img/icons.svg#icon-user"></use>
            </svg>
          </div>
          <button class="btn--round">
            <svg class="">
              <use href="src/img/icons.svg#icon-bookmark-fill"></use>
            </svg>
          </button>
        </div>

        <div class="recipe__ingredients">
          <h2 class="heading--2">Recipe ingredients</h2>
          <ul class="recipe__ingredient-list">
            <li class="recipe__ingredient">
              <svg class="recipe__icon">
                <use href="src/img/icons.svg#icon-check"></use>
              </svg>
              <div class="recipe__quantity">1000</div>
              <div class="recipe__description">
                <span class="recipe__unit">g</span>
                pasta
              </div>
            </li>

            <li class="recipe__ingredient">
              <svg class="recipe__icon">
                <use href="src/img/icons.svg#icon-check"></use>
              </svg>
              <div class="recipe__quantity">0.5</div>
              <div class="recipe__description">
                <span class="recipe__unit">cup</span>
                ricotta cheese
              </div>
            </li>
          </ul>
        </div>

        <div class="recipe__directions">
          <h2 class="heading--2">How to cook it</h2>
          <p class="recipe__directions-text">
            This recipe was carefully designed and tested by
            <span class="recipe__publisher">${recipe.publisher}</span>. Please check out
            directions at their website.
          </p>
          <a
            class="btn--small recipe__btn"
            href="${recipe.sourceUrl}"
            target="_blank"
          >
            <span>Directions</span>
            <svg class="search__icon">
              <use href="src/img/icons.svg#icon-arrow-right"></use>
            </svg>
          </a>
        </div>
     `;
     recipeContainer.innerHTML = '';
     recipeContainer.insertAdjacentHTML('afterbegin', markup);
*/ 
//       } catch (err) {
//          alert (err)
//          }
// };
// showRecipe();

// in the console, we see our recipe, just received from the server, nicely formatted
// the path:
// https://forkify-api.jonas.io/api/v2/recipes/
// will take us to all the recipes there are for a certain search query
// https://forkify-api.jonas.io/api/v2/recipes/?search=pizza
// above route is for all pizza recipes
// the query is set to pizza after the question mark
// this is a very common format for sending variables over your URLs
// search is like a variable and pizza is the value


// Rendering the Recipe

// after loading the recipe data from our API, let's now ender it in our application
// we'll go to our HTML file to get the template for that
// we want the recipe class which is the whole gray container that will contain the rendered recipe
// Empty container has shows this message:
// Start by searching for a recipe or an ingredient. Have fun!
// there's also code for a loading spinner, for an error, and for the recipe itself
// loading the recipe was step one and now rendering it will be step two
// for now, we are doing this like a really big function
// once we start thinking about the architecture, we will then break up the code into functions and modules and classes
// for now, as always, we will start by creating a big template literal so we can replace all the data in it as we need
// we switch in the data we need:
// replace string with recipe.image, whose property is a URL pointing to the location of the image on the Forkify API server
// the recipe title we will use in place of the text string and as an alt text of the image
// then we have the clock icon, so the 45 is the cooking time -- we replace it with ${recipe.cookingTime}
// further down we have servings; the static 4 will be replaced with data coming from the recipe object, recipe.servings
// right now we have two list elements for the static ingredients example, one element for each ingredient, but we'll tackle that later
// we change recipe publisher to recipe.publisher
// with the source URL, we have the URL of the recipe itself, where it comes from -- we replace that with recipe.sourceUrl
// before we can see the result, we need to insert this HTML into our DOM
// for that, we can use the insert adjacent HTML method which we need to apply to the parent element
// that's already selected in the uppermost part of the code, the element with the class of recipe
// it's the div element called recipe container where we want to attach the HTML markup
// so recipeContainer.insertAdjacentHTML('afterbegin', markup);
// as a first child and then the markup variable we just created
// this should now render the recipe in the user interface except for the ingredients which, for now, will still be the old ones
// the recipe is displaying nicely already
// although there is still the message from the no recipes saved start of the program
// and all of the icons are missing
// we'll start with removing the message
// before we insert any new markup, we need to get rid of the markup that is already there
// let's simply use recipeContainer.innerHTML and set it to nothing:
// recipeContainer.innerHTML = '';
// now the previous markup is gone
// let's now worry about the ingredients
// we'll need to loop over the ingredients array
// for each, we should create a markup
// we take recipe.ingredients and then loop over that using an array method
// in the end, the expression we need here has to return a string of HTML
// our array method need to return something, therefore, and that means foreach is not the way to go
// instead, we will use map which returns a new array of the same length which, in the end, we'll be able to join
// ${recipe.ingredients.map()}
// now we can loop over the array by specifying a callback function
// each element is going to be called ingredient
// then we can replace a string
/* 
${recipe.ingredients.map(ing => {
    return `
        <li class="recipe__ingredient">
              <svg class="recipe__icon">
                <use href="src/img/icons.svg#icon-check"></use>
              </svg>
              <div class="recipe__quantity">${ing.quantity}</div>
              <div class="recipe__description">
                <span class="recipe__unit">${ing.unit}</span>
                ${ing.description}}
              </div>
            </li>
    `;
    }).join('')}
*/ 
// let's think about the data here
// each array element is an object which has quantity, unit, and description
// we can say ing.quantity, ing.unit, and finally, instead of pasta, ing.description
// now we have an array in which each element wil contain this markup corresponding to an ingredient
// all we need to do now is to transform that array of strings into one big string
// we can take the result of this map which is that array and call join on it:
//    }).join('')}
// when we save this, then our eight ingredients render in HTML
// switching out the API URL in the fetch renders the other recipe
// the one thing still missing is the icons
// why is that?
// the page displayed in the browser is the HTML from the dist folder
// all the images and assets have been coming from that folder, including icons
// icons have been coming from the icon.svg file
// now, however, the icons are coming from the icons.96fe577f.svg file -- icon search, for example
// however, in our template literal, we are still writing the old path to the icons: src/img/icons.svg#icon-clock, for example
// right now, JS won't be able to find this
// in the dist folder there is no source/image folder in which there is icons.svg as that only exists in our source folder, where we are developing the application
// when we are shipping the application already, we using the data from the dist folder instead
// we need, therefore, a way to tell our JS that the icons file is no longer the former one but the latter
// we can do that with Parcel by importing the icons file
// we go to the top of our file, where like to keep all the imports
// in Parcel, we can import all kinds of assets besides JS files, including images
// if you are running Parcel 1:
// let's import what we'll call icons, but the name can be anything we want
// we need to find a path to the original icons file from where we are in controller.js
// exactly the way we browse the file tree in the terminal:
// we need to go up to the parent folder and to the source folder, the parent of js, and from there, we can go into images and then icons.svg
// import icons from '../img/icons.svg'
// if you are running Parcel 2:
// it works almost the same way
// for any static assets that aren't programming files -- images, videos, sound files -- we need to write url: then the path to the file
// import icons from 'url:../img/icons.svg'
// when logged, icons is revealed to be nothing more than the path to the new icons file:
// http://localhost:1234/icons.96fc577f.svg
// in the path, the local host is our dist folder
// in that dist folder, the 96fc577f icons file -- is the one we need
// everywhere in the rest of our code where it says "icons," we have the old path
// we want to replace it with the new path
// we select all of them using Commmand or Control+D
// if that doesn't work, you can use Control+F to find each occurrence
// we can delete them all and replace them with the new icons variable
// when we render the HTML, we see all the icons are back
// adding a loading spinner, a very common pattern seen in applications
// we will create an external function at the top of the code that will be generic so we may reuse it
// replace old icons path with new
// we add HTML to the DOM as a child of the parent element
/* 
const renderSpinner = function(parentEl) {
    const markup = `
        <div class="spinner">
            <svg>
                <use href="${icons}#icon-loader"></use>
            </svg>
        </div>
    `;
    parentEl.innerHTML = '';
    parentEl.insertAdjacentHTML('afterbegin', markup);
}
*/
// why this is going to work:
// in the CSS, we see that the icon inside the spinner class has a rotation animation that keeps going forever
// that's the infinite attribute in the animation property
// Jonas created this rotation animation manually using key frames
// it rotates the element to 360 degrees
// before we insert the above code, we should clear the parent element
// as before, we set the inner HTML to nothing
// parentEl.innerHTML = '';
// then we render the spinner and then the parent element, in this case, the recipe container:
// renderSpinner(recipeContainer);
// for testing it in the console, the slow 3G setting will allow the spinner to appear a bit longer
// to finish this section, we will add polyfills for ES6 features to our code base
// to do that, we install some special packages called npm core-js
// we can install multiple packages at the same time by appending "regenerator-runtime":
// $ npm i core-js regenerator-runtime
// in package.json, they should show up under dependencies: core-js and regenerator-runtime
// then we import them at the top of our file below 'import icons from...'
// import 'core-js/stable';
// import 'regenerator-runtime/runtime';
// 'regenerator-runtime/runtime' is for polyfilling async/await
// core-js/stable is for polyfilling everything else
// we could cherry-pick some features and only import those, but it's simpler to polyfill everything
// when we test in the console, we see that everything is working


// Listening for Load and Hashchange Events

// let's now add some event listeners to our application and simulate that we already have some search results in place
// going by our flowchart, we already implemented the loading of a recipe and the rendering of it
// now we want to hook up two event listeners so the recipe is loaded upon either of the two events happening: the user selects recipe from the results list or the page loads with recipe ID
// clicking on a recipe, its URL contains a hash symbol #
// everything that comes after the # symbol is called the hash
// whenever that hash changes, a new recipe is going to be loaded
// that changing of the hash is an event for which we can listen
// we can listen for that hash-change event, take the hash, then from there take the ID, then load the recipe with that ID
// to start, we need a way of triggering a change of the hash
// we can do that by adding a fake link in the search results in index.html:
// <a href="#alphanumericstring1">RECIPE 1</a>
// now there is a very small link on the HTML page that, when clicked, changes the hash
// we add a second one:
// <a href="#alphanumericstring2">RECIPE 2</a>
// clicking either of these changes the hash
// we can listen for that change with an event listener at the bottom of the controller.js code
// the name of the event is 'hashchange'
// window.addEventListener('hashchange');
// the function we want to run then is showRecipe
// we will remove it from just above and only run it whenever that hash changes:
// window.addEventListener('hashchange', showRecipe);
// the next step is to get the recipe ID from the hash
// regardless of which sidebar link the user clicks, the same recipe will load as the same ID is hard coded in them
// instead, we want to show the recipes corresponding to unique IDs
// we want to get the ID dynamically from the hash
// we can do that from inside the try
// the ID is window.location, the entire URL, and from there we take the hash
// try {
//  const id = window.location.hash;
// }
// if we log the id, we see:
// #5ed6604591c37cdc854bc886
// which is the ID preceded by the hash symbol
// we want to remove that first character that is the hash symbol, starting to read from the string at the first position
// we can do that with the slice method, starting at one and going all the way to the end
//  const id = window.location.hash.slice(1);
// instead of hard-coding the ID, we use:
// const res = await fetch(
//  `https://forkify-api.herokuapp.com/api/v2/recipes/${id}`
// );
// what happens if we take the entire URL, copy it, and try to open it in another tab?
// no recipe shows up at all
// we opened the page, but this time, the hash didn't change nor did we change it
// so we also want to listen for the load event, that is, the event of the entire page loading
// we add a new addEventListener by copying the original addEventListener and replacing 'hashchange' with 'load':
// window.addEventListener('load', showRecipe);
// but this would create unnecessary duplicate code
// we can do both event listens at the same time
// imagine the difficulty if you had ten events for which you wanted to listen
// instead, we can do an array which contains the two events, 'hashchange' and 'load'
// we can loop over this array and do something using forEach
// in this array, each element is an event, ev for short
// then we add window.addEventListener and then the event and then the handler function
// in the first iteration, the ev will be hashchange and, in the second, it will be load:
// ['hashchange', 'load'].forEach(ev => window.addEventListener(ev, showRecipe));
// one more scenario:
// if we don't have any hash, we then get an error
// our spinner keeps showing that the application is loading 
// we are trying to read the ID but the location doesn't have a hash
// we have an empty string for which we are trying to find a corresponding recipe
// solution is to put a simple guard clause right after showRecipe try:
// if (!id) return;
// this is the modern way of performing this test
// the previous way would have to write if id and then wrap of the following code the if block, creating unnecessary nesting making our code harder to read


// The MVC Architecture

// we've already implemented part of the Forkify application, but at this point it has no structure
// it's now time to address this project's architecture and software architecture in general
// why do we even need an architecture when we build software?
// first, the architecture will give our project the structure in which we can then write the code
// structure means how we organize and divide the code into different modules, classes, and functions
// all these hold our code together and give it structure
// the second reason is maintainability
// when we build a project we always need to think about the future and keep in mind that the project is never really finished
// we will always need to change things about the project in the future and we will need to maintain it
// and that only works if the project is nicely structured
// plus, we might want to add new features to the project, which brings us to the third reason, expandability
// this is the ability to easily add new features in the future, which is only possible with a good structure and a good overall architecture
// the perfect architecture is one allowing for all three of these characteristics of structure, maintainability, and expandability
// in order to achieve that perfect architecture, we can create our own from scratch, as we did in the Mapty project
// however, that only works with a really small project
// when a project grows more complex, it will be very hard to achieve a good architecture for it on our own
// instead, we can opt for a well-established architectural pattern that developers have been using for years and even decades
// exmaples are: Model View Controller, Model View Presenter, Flux, and many others
// we will do that here with the Forkify project, as it's a bit more complex than the Mapty project
// these days, in modern web development, many developers use a framework like React, Angular, Vue or Svelte to take care of the architecture for them
// in those cases, developers don't have to think a lot about architectures on their own
// this is a good idea at a certain point, especially for large scale applications
// however, it's very important that you really know JS before switching to these frameworks, including how to implement an architecture by yourself
// this will make it much easier to learn React or Vue or whatever framework you choose later
// wherever it comes from and whoever develops it, there are some components that any architecture must have:
// business logic, state, an HTTP library, application logic, and presentation logic
// business logic:
// all the code that solves the actual business problem
// the code direclty related to what the business does and what it needs
// if your business is WhatsApp, your business logic will include sending messages
// if your business is a bank, its business logic will cover how to store transactions
// if your business is a budget manager, your business logic will include calculating taxes
// business logic is the logic that solves the problem the business was created to solve in the first place
// state:
// one of the most important aspects of any web application
// this is what stores all the data about the application's front end that is running in the browser
// should store any data you might fetch from an API or data a user inputs or what page a user is currently vieiwing, and so on
// this data should be the single source of truth, which should be kept in sync with the user interface
// meaning, if some data changes in the state, the user interface should reflect that
// also true the other way around, if something changes in the UI, the state should aslo change
// storing and displaying data and keeping everything in sync is one of the most difficult tasks when building web apps
// that's why there are many state management libraries like Redux or MobX
// in this project, we'll keep things very simple and use a simple object to store our entire state
// HTTP library:
// responsible for making and receiving AJAX requests
// we've been doing that using the fetch function and we'll keep doing that here
// most real world apps need some interaction with the web, so the use of a library is optional but almost always necessary
// application logic (router):
// this is code concerned only with the implementation of the application itself
// the technical aspects of the applications which are not directly related to the underlying business problem
// for example, application logic includes handling of UI events and naviation on the page
// that's why this component is often also called a router, mapping actions to the user's navigation
// presentation logic (UI layer):
// all about the visible part of the application
// presentation logic is responsible for displaying the application state on the user interface in order to keep everything in sync
// any good architecture has a way of separating all of these components instead of mixing them all together in one big file
// model view controller
// a well-established architecture or pattern containing three parts that we're going to use in this project
// the view is for the presentation logic, the part of the app interacting with the user
// the model is all about the app's data, which is why it usually contains the state and also the business logic that manipulates the state
// it also contains the HTTP library that might get data from the web, from an API or some back end
// these two should be kept closely together
// the controller contains the application logic
// it sits between the model and the view, creating a bridge between them where they would otherwise know nothing about one another
// a significant goal of the MVC pattern is to separate business logic from application logic, which makes developing the application so much easier
// as a consequence, we need something to connect these two parts, and that is the controller
// let's take a look at a typical flow of actions and data as soon as an event happens in the user interface, like a click, for example
// to start, the controller will handle that event, because handling an event is doing something in the application, which is clearly a part of application logic
// this handling might involve updating the user interface and asking the model for some data
// we can say that the controller dispatches tasks to the model and to the view -- it controls and orchestrates this entire action and, in fact, the whole application itself
// asking the model for some data might involve an AJAX request to the web, which is exactly what the model does
// when the data arrives, the controller takes that data and sends it to the view
// the view will render that data to the user interface and finish this whole cycle
// in the diagram, dotted arrows represent data flow between different components of the architecture
// the solid arrows represent actual function calls and module imports
// we can see that it's only the controller which imports and calls functions from the model and from the view, but never the other way around
// as previously mentioned, the model and view stand alone from one another completely and don't import one another
// they don't even import the controller nor do they even know that the controller exists
// they sit and wait to get some instructions (which will come from the controller)
// let's see how this MVC architecture applies to the part of the Forkify app we've already implemented
// user selects recipe and page loads with recipe ID events are associated with the controller
// loading the recipe happens in the model
// the controller calls some function that is in the model
// the model then asynchronously gets the recipe data from the API
// once that data arrives, the controller asks for it, receives it, and sends it to the view
// the view renders the recipe on the screen
// this MVC architecture flowchart is still quite abstract because it is what we will implement, now how we will implement
// an implementation diagram of our MVC architecture, only about loading and rendering a recipe, shows:
// model and controller are implemented in a module, while recipe view is a class
// when the user click on a search result, there is a control recipes function in the controller that will handle the event
// this controller will instruct the recipe view to render a loading spinner while the user interface waits for the data to arrive
// in the meantime, the controller also calls the load recipes function in the model to fetch the recipe data from the Forkfiy API
// now the model also contains a big state object that we export from the model
// this state will also contain all sorts of data, such as the current recipe, search results, bookmarks, etc.
// as the data arrives, it will be stored in this state object
// the controller then reaches into the state object, grabs the recipe data, and finally calls the render method on the recipe view with that data


// Refactoring for MVC

// we'll start by creating the necessary new files so we can split up our code between them
// inside of src and js, let's create a new file called model.js
// this will be the module within which we write our entire model
// for the view we will actually need multiple views, one for each feature
// now we're working on displaying the recipe, so this one will be called recipeView
// let's create a new folder for the view in order to not clutter our js folder
// in controller.js, we'll have one big module for all the controllers
// then one big file for all the models, for the recipe, for search, for bookmarks
// but for the views, we'll have one model for each of the different views
// one reason for this is that the views are much bigger files
// we don't want a file with 500 lines of code
// we could split up the model and the controller, but that would make this project confusing to follow
// let's start with the model
// we going to have a big state object
// inside, it will contain an object for recipes, search, and bookmarks
// starting with the recipe, there will be a function for loading it that will be called controlRecipes, which will sit between loading the recipe and rendering it using the view
// remember that the controller sits between the model and the view and acts as a kind of bridge
// in our model, let's create that state object and in it the recipe, which is also an empty object in the beginning
// then we will export this state so that we can use it in the controller
// let's also create the loadRecipe function
// we also export it so we can use it in the controller
// this function will be responsible for fetching the recipe data from our Forkify API
// this will be an async function
// grab previous code that is concerned with getting the data
// it starts with where we fetch the recipe from the API
// the code for rendering the spinner has nothing to do with the business logic so we will save it for the presentation logic where it will go into the view
// and getting the ID also isn't business logic
// it's more about the application logic, making the application work, so we'll keep it that part in place
// adjustments to getting the data code:
// we don't now which ID to fetch
// we should pass that ID into this function
// the controller will get that ID so when it calls the model and the loadRecipe funciton, the ID can pass into it from there
// recipe should now be state.recipe
// let becomes const
// log state.recipe instead of recipe
// when the state objecct is going to get updated by loadRecipe, that state is also updated in the controller which imports the state
// this will work because there is a live connection between the export and the imports
// let's now import all of that into here
// we import at the very top of controller code
// from the model we want to import everything
// we have a few named exports -- there are named and default exports, and these are named explicitly
// in our case, we can simply import everything and call model
// so here in the controller we will end up with model.state and model.loadRecipe imported from:
// import * as model from '/model.js';

// back to loading the recipe
// spinner should be outside/above:
// if (!id) return:
// renderSpinner(recipeContainer);

// let's call the actual function, model.loadRecipe and pass in the ID
// this is an async function and therefore will return a promise
// therefore, we have to await that promise before we can move to the next step in the execution of this async function
// this is the exact situation of one async funciton calling another async function
// remember, an async function will return a promise we need to handle whenever we call it
// that is, if we want to get some result out of it, or if we want to stop the execution in the function calling another async function
// 1) Loading recipe
// model.loadRecipe(id);

// add some error-handling to model as well
// try up top and all the way, catch the error and alert is as well
// remember that this loadRecipe function doesn't return anything
// therefore, we are not storing any result in a new variable
// instead, we will get access to the state.recipe that will be manipulated right here
// you can see that this loadRecipe function is clearly not a pure function
// it has the side effect of manipulating this state variable outside of it
// there are different ways of avoiding that, but they're a lot of work and it's just not worth it in this case
// we now have access to model.state.recipe
// in order to see if everything still works, let's store that recipe into the recipe variable so we can then render it using the code we already have
// so, temporarily, recipe, then we destructure it
// const { recipe } = model.state;
// when we run the Forkify app and reload, we see that it's working
// it's important to keep checking this when we are refactoring code

// now comes the recipeView
// we need to set up the view
// it will be a class called RecipeView because later we will also have a parent class called View which will contain a couple of methods that all the view should inherit
// using classes makes all of this very simple to implement
// also, we want each view to have a few private methods and properties, and classes make that really easy to implement as well
// one of the private properties we want each of these classes to have is the parentElement
// we want to set it equal to the recipe container
// it will make it really easy to render the spinner and to render success or error messages or to render the recipe itself
// next, we want to export something from this recipeView module
// we might export the entire class so then in the controller we'd have to import that class and create a new object out of that, a new RecipeView object
// however, in that situation it might be possible to create more than one view and we would never want that
// also, it would add unnecessary work to the controller, which we want to keep as simple as possible
// in order to avoid all that, we'll create the object here and then export it so no one from outside this class will have access to anything other than the object
// so all we do is to export default and then a new RecipeView
// we don't pass any data in and therefore doen't even need any constructor
// then we import here in controller.js and we can give it any name
// calling it recipeView makes the most sense
// then views and then recipeView.js:
// import * as model from './model.js';
// import recipeView from './views/recipeView.js';
// how do we pass any data into the recipeView?
// because we're not creating the new object ourselves, we can't pass any data in like with a constructor, because we've created the object in the RecipeView module already
// actually, that was on purpose, so we can create a method called render
// we want to call recipeView.render
// then all we do is pass in the data which will be model.state.recipe:
// recipeView.render(model.state.recipe);
// render is a very common name for methods
// in React, for example, it is also called render
// render is also a very descriptive name for what is going to happen
// if we did export the entire class, then here we would have to do:
// const recipeView = new recipeView(model.state.recipe);
// we would have to pass in the data via model.state.recipe whenever we created a new recipe
// this would be possible, but the nice render method is a lot more descriptive and cleaner for all the reasons previously stated
// this render method will now accept data and store it into the object
// let's add the public render method in recipeView
// this is part of the public API
// this receives data and will then set it to #data
// the recipeView render method and its two properties are something that all the views are going to have in common, and will be beautiful to work with
// now we'll do something with this data, which is to render it
// we want to take markup code from above, cut it, and paste it into our view
// because our render method will later be common to all views, we will not put the cut markup code there but just below it
// however, each view will render different HTML
// we will simply have a method that generates that HTML so the render method can then render it, #generateMarkup
// this will be a private method and since we're using Babel here, we can already us this syntax
// the code that's going to generate this markup variable can immediately be returned
// this is not going to do anything yet because what is the recipe in this case?
// it's nothing, as it's not defined at all
// where is the data in this case?
// it's in #data
// let's take a look at our controller start from the beginning
// the recipe is loaded here:
// await model.loadRecipe(id);
// that will then be stored in the state object
// then we take model.state.recipe, the data we just received in the above step, and that data is passed into the render method
// the render method then takes that data and stores it inside of this.#data
// this is so we can use that data all over the place inside of this object
// by the way, this is exactly what we have in the architecture diagram.
// inside of controlRecipes, the loadRecipe function is called, then the recipe data goes into the state
// then that data passes right through the controller and goes into the render method, which then, in turn, calls generateMarkup
// we've concluded that the recipe data is located in this.#data
// we will therefore copy it and then replace all the occurrences of recipe in the code
// we'll hit Command + D and replace all recipe. with this.#data.
// below the newly pasted-in code we have:
// recipeContainer.innerHTML = '';
// recipeContainer.insertAdjacentHTML('afterbegin', markup);
// which isn't supposed to be here because all the larger function does is to return an HTML string
// it'll be the render method that'll be responsible for putting the HTML onto the page
// so we'll move that code snippet up to the render method
// let's say that the markup is this.#generateMarkup
// we've got some errors here but we are still refactoring, so let's not mind about that
// now that we have our markup, we need to put it on the page
// we need to start by clearing the parentElement
// let's create a small method for that and get into the habit of abstracting some code
// we can say this.#parentElement.innerHMTL and set it to empty
// this method will be reusable for all the views that have a parentElement property like this one
// we can now call that method with this.#clear;
// we can now remove recipeContainer.innerHTML = '';
// and to finish, we can finally render that HTML to the page by swapping in this.#parentElement for recipeContainer:
// this.#parentElement.insertAdjacentHTML('afterbegin', markup);
// this is now a nice, small function:
// rename showRecipe controlRecipes
/*
const controlRecipes = async function() {
  try {
    const id = window.location.hash.slice(1);
    console.log(id);

    if (!id) return;
    renderSpinner(recipeContainer);

    // 1) Loading recipe
    await model.loadRecipe(id);

    // 2) Rendering recipe
    recipeView.render(model.state.recipe);
  } catch(err) {
      alert(err);
    }
};

['hashchange, 'load'].forEach(ev => window.addEventListener(ev, controlRecipes));

*/
// what we're missing is to export the renderSpinner into the view
// it has nothing to do with the controller and so it belongs in the view
// cut the renderSpinner function from the controller and paste it into recipeView
// renderSpinner is not a function but a public method
// the controller can then call this method here as it starts fetching the data
// we also now have the beauty of the parentElement already being inside of the object
// remove parentEl as input of renderSpinner function
// replace parentEl in inner and insert with this.#parentElement
// the icons variable is not defined in the recipeView module
// need to move it from the controller into recipeView
// we need to call the renderSpinner method in controlRecipes:
// remember that we no longer need to pass in parentElement
// if (!id) return;
// recipeView.renderSpinner();
// we have recipeView and then renderSpinner which we know will automatically render the spinner on the recipeView
// the same will later be the case with other views
// for example, we will have a renderSpinner on the bookmarks view
// we call these same methods on all the views and they act on whatever view for which we're calling them
// this works so nicely as an architecture because we have the parentElement and the data property in the RecipeView class in recipeView.js
// testing to see if this works reveals errors
// Parcel is letting us know about a big one, the failure to resolve the import icons url in recipeView:
// import icons from 'url:../img/icons.svg';
// it makes sense there is an error with it as it this view is now in a different folder
// we're only going on folder up, which puts us in the js folder
// we need to go into the images folder, which is one more level up, like this:
// import icons from 'url:../../img/icons.svg';
// we have a bug; in the webpage appears:
// ${(_CLASSPRIVATEFIELDGET(THIS, _DATA).TITLE)}
// results from not calling the two private methods in recipeView.js
// const markup = this.#generateMarkup();
// this.#clear();

// we should change the form of recipe quantities
// currently in decimal form: 1.5 tablespoons of X
// looks nicer if it's in standard form: 1 1/2 tablespoon
// for that, we'll use an external library which will easily do this conversion for us
// google npm fractional
// using this package, you can create new fractions based on decimal numbers and do all kinds of multiplying, dividing, even converting them to a string
// we will convert each number to a fraction and then convert them into a string
// this is how we install it via the terminal in recipeView.js:
// npm install fractional
// add to imports:
// import fractional from 'fractional';
// we see, again, that for any libraries or packages we import from npm, we don't need to specify their path
// all we have to do is write their name and then what they export:
// import (name of export) from 'name of import';
// in our case, we're exporting Fraction:
// import Fraction from 'fractional';
// because many npm packages are still using CommonJS, you'll see that the npm fractional page recommends:
// var Fraction = require('fractional').Fraction
// let's now use Fraction in recipeView.js by having it precede ing.quantity:
// <div class="recipe__quantity">${new Fraction.Fraction ing.quantity}</div>
// we use Fraction.Fraction because it is inside of Fraction where the Fraction function is located
// to make this a bit nicer, we can use destructuring right at the top of recipeView.js:
// import {Fraction} from 'fractional';
// then, as per documentation:
// <div class="recipe__quantity">${new Fraction(ing.quantity).toString}</div>
// can see that when Fraction was destructured it became the actual function
// for recipe ingredient cilantro, this error appears using Fraction:
// quantity reads "NaN NaN/NaN"
// this is because previously we had null for a value
// we need to check if the number does exist: if it does, do this; if it doesn't, put an empty string there
// <div class="recipe__quantity">${ ing.quantity ? new Fraction(ing.quantity).toString() : '' }</div>
// refactor larger function and move to bottom of code
// call it #generateMarkupIngredient
// it will then receive (ing), the ingredient
// inside the map, we can then call #generateMarkupIngredient()
// let's copy it because VS Code doesn't really understand private methods yet
// ${this.#data.ingredients.map(this.#generateMarkupIngredient).join('')}
// we've successfully refactored this part
// we're also now done refactoring the entire code we had to the model-view-controller architecture


// Helpers and Configuration Files

// many real world applications have two special modules that are completely independent of the rest of the architecture
// these are a module for project configuration
// and a module for some general helpr functions that will be useful across the entire project
// let's implement these modules in our own project

// Configuration Module
// in our JS folder we create a new file called config.js
// this file will hold all the variables that should be constants that will be reused across the project
// this configuration file (hence the name config) will allow us to easily configure our project by simply changing some of the data that is in it
// of course, we do not want to put all the variables into this file, only the ones that are responsible for defining some important data about the application itself
// for example, the API URL (currently in model.js) we will reuse in multiple places across this project, for getting search data or uploading a recipe to the server
// imagine that at some point the URL needs to be changed, as a version 3.0 may be released
// as always, we don't want to have to change that everywhere, just have a variable which contains the URL which we can then reuse
// let's cut the URL from model.js
// you might argue that we can create a variable in model.js, but then we would have all these configuration variables spread across multiple modules, so it's way easeir to have them in one central location
// we'll call the config.js one const API_URL
// we'll export it from there
// with API_URL we're using uppercase as this is a constant that will never change
// using uppercase for that kind of variable is common practice, especially in a configuration file like this
// another great candidate for being a configuration variable is going to be the API key generated from the documentation page
// for now, let's import the API URL into the model
// remember that in modle we have a named import and later we'll have more
// we could import them all at the same time as config:
// import * as config
// but this time we prefer to import them one by one with their actual name
// we do that by using curly braces and the name of the variable and then config is in the same folder:
// import { API_URL } from './config.js';
// in model.js, under loadRecipe we can now place API_URL into the fetch:
// const res = await fetch(`${API_URL}/${id}`);
// and our application should now be back to working

// Helpers Module
// a new file called helpers.js for helper functions
// this file will be a central container for functions we reuse over and over in our project
// one great candidate is a function that will get JSON and include some error handling
// this function will be very similar to what we did in the async JS section, an async function that will also do the fetching and converting to JSON all in one step
// with this, we abstract all this functionality into one nice function we can then use all over our project
// we can reuse this function for all kinds of URLs
// let's now put all of this into a try block and then catch the error
// what are we going to do with the error here?
// let's say we want to handle the error in this function, right in model.js where we will actually use the getJSON method
// so, in model.js, we will import using the exact variable name
// import { getJSON } from './helpers.js';
// let's use getJSON here:
// const data will be await getJSON and then the same URL
// there's still something missing here which is to return the data from this function
// return data;
// just as we had in the last lesson, we have one async function -- load recipe -- calling another async function, getJSON
// this data (in helpers.js), therefore, will be the resolved value of the promise that the getJSON function returns (from model.js)
// in model.js, for error handling, let's say we want not to alert but to log the error in the console
// and we want to do it in a special way so we can see which errors are our own by using emoji to make the error visible
// console.error(`${err} 💥💥💥💥`);
// remember that the error is actually occurring in the getJSON function in helpers.js and not in model.js
// this is temporary error handling we will improve dramatically in the coming lectures
// when an error occurrs in the getJSON function in helpers.js, the promise that function returns is still being fulfilled 
// it's a successful promise even if an error resulted from it being run
// to demonstrate, if you enter an invalid URL in the app, the error returned in the console will be:
// (invalid URL) 400 (Bad Request) helpers.js:5
// the log shows the actual error happening at helpers.js:11
// however, this is not where we want to handle that error
// we want to handle it in model.js
// instead of this error message:
// console.error(`${err} 💥💥💥💥`);
// which is a consequence of the first error, we'd like to get the error message inside of the model
// we do it by re-throwing the error
// we have to use throw, then take the error object we already have and and throw this new error:
// throw err;
// with this, the promise being returned from getJSON will actually reject
// when we try the invalid URL again, we get the same error message in the console we had before, but right in model.js where we want it:
// Error: Invalid _id: (invalid URL) (400) 💥💥💥💥  model.js:27
// we propagated the error down from one async function to the other by re-throwing the error in the helpers.js catch block
// this is very important to be able to do and we will come back to it in a future lesson
// to finish, let's make our getJSON asynch function in helpers.js more robust and more real world by adding a time out
// that is, setting a time beyond which the request fails
// this is important to prevent really bad internet connections keeping this fetch running forever
// we can take the starter code from the previous async JS section higher up here in controller.js
/*
const timeout = function (s) {
  return new Promise(function (_, reject) {
    setTimeout(function () {
      reject(new Error(`Request took too long! Timeout after ${s} second`));
    }, s * 1000);
  });
};
*/
// in place, this will return a new promise which will reject after a certain number of seconds
// we will have a race between this timeout promise (taking whatever number of seconds we pass into it) and the fetch function responsible for getting the data
// whichever one completes first will win the race
// to put that into code, that works by using Promise.race which takes in two promises
// the first will be the fetch url and the second will be the time out with a ceratin number of seconds
// let's test 0.5 for the seconds
// repeated error stems from not calling Promise.race, now corrected
// to test the 0.5 seconds timeout, slow the network speed, and now the request takes too long after half a second
// what happened: after half a second passed, the promise rejected with "Request took too long!" message
// re Promice.race, remember that as soon as any of these promises in the reace rejects or fulfills, that promise will become the winner
// the rejected promise will trigger the catch block
// that error will then be throw again in helpers.js
// then it will makes its into the load recipe function in model.js and be handled down here with the four explosion emojis error message
// let's set the timeout to a more realistic value, 10 seconds
// if we insert that, it will be a "magic" number or value -- one that seems to appear out of nowhere
// someone reading the code and finding the 10 will not understand what it's doing
// this is the perfect candidate for a configuration value
// if we want to change that value at a later date we can do that through the config file:
// export const TIMEOUT_SEC = 10;
// we then import that file from config.js into helpers.js
// we create a named import and use curly braces
// we can then use the timeout second constant
// anyone who is going to read this code will now see that this is one of the configuration values because
// A) it's in uppercase
// and B) because it's now a variable, and therefore no longer a static magic number


// Publisher-Subscriber Pattern
// how we can listen for and handle events in our MVC architecture by using the Publisher-Subscriber Pattern
// analyzing the code we have so far:
// ['hashchange], 'load'].forEach(ev => window.addEventListener(ev, controlRecipes));
// we're listening for the hashchange and load events in the controller which doesn't make a lot of sense
// everything related to the DOM, to the view, should be inside the view
// imagine we were handling a click event on some DOM element -- listening for that should for sure go into the view
// dealing with the hashchange and load events has more to do with DOM manipulation or the DOM itself than with the controller
// we therefore need a way of putting this logic into a recipe view
// however, the function we use to handle these events is sitting inside of this controller module
// we have a problem here: 
// we don't want this code here but in the view:
// ['hashchange], 'load'].forEach(ev => window.addEventListener(ev, controlRecipes));
// however, in the above code, we DO need the controller function controlRecipes
// but we do NOT want to put the const controlRecipes function in view.js
// recapping previous lessons, we want to handle events in the controller because otherwise we'd have application logic in the view, which we don't want
// on the other hand, we want to listen for events in the view, because otherwise we'd need DOM elements in the controller, meaning presentation logic in the controller, which would be wrong for our MVC implementation
// event listeners should be attached to DOM elements in the view, but evens should be handled by controller functions in the controller module
// looking at the architecture diagram, we have the controlRecipes function in the controller and we have a special method in the view, the addHandlerRender
// we might think it's very easy to connect these two functions
// why not simply call the controlRecipes functions right from the view whenever an event occurs?
// that isn't possible because of the way we set up the architecture
// the view doesn't know anything about the controller
// it doesn't import the controller, so we can't call any of the functions that are in the controller from the view
// it only works the other way around and therefore it's more complex than this

// fortunately there is a good solution: the Publisher-Subscriber Design pattern
// design patterns in programming are standard solutions to certain kinds of problems
// in the P-S pattern, we have a publisher --  which is some code -- that knows when to react
// in this case, that's going to be the addHandlerRender function because it will contain the addEventListener method
// therefore, it will know when to react to the event
// on the other hand, we have a subscriber, which is code that wants to react
// this code should be executed when the event happens
// in this case, the controlRecipes function we already have in our controller
// remember, the publisher doesn't yet know the subscriber exists because the subscriber is in the controller that the view can't access
// finally, the solution to the problem:
// we can now subscribe to the publisher by passing in the subscriber function as an argument
// in practice, that means as soon as the program loads, the init function is called, which in turn immediately calls the addHandlerRender function from the view
// this is possible because the controller does import both the view and the model
// as we call addHandlerRender, we pass in controlRecipes as an argument -- we susbcribe controlRecipes to addHandlerRender
// at this point, the two functions are finally connected
// now addHandlerRender listens for events using the addEventListener method as always
// as soon as the event happens, controlRecipes function willbe called as the callback funciton of addEventListener
// in other words, as soon as the publisher publishes an event, the subscriber will get called
// this allows us to keep the handler in the controller and the listener in the view, everything nicely separated
// let's implement all of this
// cut this code from controller and create a new method with it in recipeView.js:
// ['hashchange', 'load'].forEach(ev => window.addEventListener(ev, controlRecipes));
// since we don't know about controlRecipes, swap out handler for it
// and that's it for the function
// this isn't a private method because it needs to be part of the public API of this object so we can call it in the controller
// let's create an init function at the bottom of the code first then call it:
/* 
const init = function() {
  recipeView.addHandlerRender(controlRecipes);
};
init();
*/


// Implementing Error and Success Messages

// let's now implement real world error handling in our application
// instead of always logging errors to the console
// the error we'll work with is using a false ID that can't be found on the server
// currently, we get our error message, invalid ID, the ID itself, plus the status code in the console
// the real world way of handling an error is to display a message in the user interface so the user can know what's going on
// error handling will mean displaying an error message in the view
// up until now we have been handling the error in the model
// handling has meant logging the error to the console with small emoji
// this current strategy isn't correct and isn't happening in the correct place
// if we want to display something in the view, that code should be in the view and not in the model
// therefore, let's go back to our code in the view and implement a new method there responsible for displaying that error message
// first, we grab the HTML element code from index that has the class of error:
/*
<!-- <div class="error">
            <div>
              <svg>
                <use href="src/img/icons.svg#icon-alert-triangle"></use>
              </svg>
            </div>
            <p>No recipes found for your query. Please try again!</p>
          </div> -->
*/
// we'll put this in the view after the spinner
// renderError() {}
// as always when we create some new markup, let's create a new markup variable
// remember, we need to replace src/img/icons.svg with the ${icons} variable
// and we want to have a custom message, not hard-coded, but passed into this method
// let's add a parameter for that
// let's clear the parent element
// we should use this combination in renderError and renderSpinner above it:
// this.#clear();
// this.#parentElement.insertAdjacentHTML('afterbegin', markup);
// the code will be the same for each method
// the abstraction of this.#clear() makes it a lot cleaner in the code

// right now, in the model, we are handling the error like this:
// console.error(`${err} 💥💥💥💥`);
// that isn't what we want, though
// we want a way of getting this error into the view
// the model and the view are only connected by the controller
// it'll be the controller that will call the recipeView
// it'll be in the catch block of controlRecipes in the controller:
/*
recipeView.render(model.state.recipe);
} catch (err) {
  console.log(err);
  recipeView.renderError();  
}
*/
// so, recipeView.renderError() and then some message
// but what is this message going to look like?
// from where are we going to get it?
// because we have the same problem as before:
// in the helpers functions, whenever we got this error:
/*
if (!res.ok) throw new Error(`${data.message} (${res.status})`);
    return data;
    } catch(err) {
        throw err;
    }
*/
// it wasn't automatically propagated down to this async function in model.js:
// const data = await getJSON(`${API_URL}/${id}`); 
// which was actually calling the getJSON function
// we therefore had to re-throw the error in helpers.js to mark the whole promise as rejected so we could get into the model.js catch block
// now we're here again with the same problem
// if we get an error in model.js, then the whole loadRecipe promise will also not get rejected 
// and we'll never enter the recipe.render catch block in controller.js
// we will have to do the same thing as before which is to throw the error in model.js again:
/*
console.error(`${err} 💥💥💥💥`);
throw err;
*/
// between console.error and throw, we'll now have access to the exact same error object which we didn't previously
// we can use the same thing in controller.js as well, changing:
/*
recipeView.render(model.state.recipe);
} catch (err) {
  console.error(err);
  recipeView.renderError();
}
*/
// to (removing the console.log):
/*
recipeView.render(model.state.recipe);
} catch (err) {
  recipeView.renderError(`${err} 💥💥💥💥`);
}
*/
// here, now, our error handling is complete
// we now have a way of rendering it to the user interface and will be able to access the exact same error we got access to in the load recipe function
// however, the error message we now get is not meaningful and therefore not that useful to anyone using this application
// let's create a more meaningful one, something like, we couldn't find that recipe, please try another one
// how should we pass in that message here?
// via recipeView.renderError()?
// no, the error message should be an intrinsic property of the view itself
// cut it from controller
// in the view, under class RecipeView, we'll add another private field:
// #errorMessage = 'We could not find that recipe. Please try another one!';
// then, in the view under renderError, we'll pass in a message or, if none, set a default, which will be the above message
// in the catch portion of the code, we don't pass anything
// by doing so, we are back to having no code in our controller that is regarded as belonging to the view
// instead, the message is then by default set to the error message, which we have set as the error message for the entire object
// we now have a nice, robust error handling strategy we'll be able to use for other errors in the future
// for example, when there aren't any search results for some search terms

// let's implement a method in recipeView.js for success messages
// it will be called renderMessage and have the class of message:
/*
renderMessage(message = this.#message) {
  const markup = `
    <div class="message">
      <div>
        <svg>
          <use href="${icons}#icon-smile"></use>
        </svg>
      </div>
      <p>${message}</p>
    </div>
  `;
}
*/
// the icon will be different than previously: #icon-smile, rather than alert
// at the top of the code, under class RecipeView, we will add:
// #message = '';
// for now, it'll remain empty as we don't yet have or need a success message


// Implementing Search Results - Part 1

// handling the event of a user searching for recipes
// loading those search results and rendering them
// as we focus on user searches, and loading and rendering those search results, we need to implement the model, the view, and the controller binding everything together
// usually it's easiest to start with the data -- the model -- which means starting to make API calls in order to load search results
// once we have that part working, we can then render the results onscreen and also care about the actual event
// let's go to the model and start implementing the search functionality
// as before, we going to create a function that will be exported so it can be used by the controller:
/*
export const loadSearchResults = async function(query) {}
*/
// since it will be performing AJAX calls, it's going to be an async function
// because the function will be called by the controller, it'll be the controller telling the function for what it will search, passing a query-like string which can be pulled into the API calls
// we'll need a try catch block
// in the catch block we'll do the same as before, logging the error and then throwing it
// so that eventually we'll be able to use it in the controller
// let's implement the functionality
// let's go back to our documentations page where we get all recipes
// making a get request to this path
// the way we add a search paramenter is with a question mark and then search equals, in our case, pizza, and that is the search query
// we can already see the results for pizza
// this is the URL we need to call in our AJAX request
// in model, we can, as before, use the get JSON method
// that will fetch the data and convert it to JSON and create an error if something goes wrong in the process
// get JSON returns a promise
// we await that here and store it in data, as always
// then we add the URL in a template literal
// const data = await getJSON(`https://forkify-api.herokuapp.com/api/v2/recipes?search=pizza`)
// now we have to replace everything in it to make this work
// the first thing is to replace the URL with the API URL we already have in our configuration file
// API URL already includes recipes
// usually a URL also ends in a slash, so we add the slash to the URL in the config file and take it out in model
// const data = await getJSON('${API_URL}${id}');
// then ?search will be followed by our query:
// const data = await getJSON(`${API_URL}?search=${query}`)
// in model, let's call the function and see what we get:
// loadSearchResults('pizza');
// the logged data result we get is coming from model line 35
// we aren't getting back the complete recipe object in the console
// it's only some of the data so we can display it in the search results without the unneeeded elements like ingredients
// we'll want to take this data and store it into our state making changes to it first
// we will create some new objects based on the data we receive here
// in model, we start with:
// data.data.recipes
// this is the array of all the objects
// now we want to create a new array which contains the new objects where the property names are different
// let's map over this and each element is going to be a recipe
// here we will return a new object, copying code from above: id, title, publisher, and image url
// recipe becomes rec
// this will return an array of new objects
/* 
data.data.recipes.map(rec => {
  return {
    id: rec.id,
    title: rec.title,
    publisher: rec.publisher,
    image: rec.image_url
  }
})
*/
// where should we store it?
// in model, we'll put it into our state
// the state contains all the data we need to build our application
// let's call this one search
// all the data about the application might as well include the search query itself
// let's create a new object then specify the query which we'll start as an empty string
// then the results, starting as an empty array
/*
export const state = {
  recipe: {},
  search: {
    query: '',
    results: []
  }
};
*/
// the state should contain all the data about the application
// in this case, we might not even need the query data for now, but it's a good idea to already store it in the state for the day we may need it
// for example, we might want to add some analytics in the future to find out which queries are mode the most
// first, we will set:
/* 
try {
  state.search.query = query;
*/
// then we'll store the data:
// state.search.query = data.data.recipes.map
// let's see if everything worked:
// console.log(state.search.results);
// we find that we have exactly the kind of array we had before
// the imaage URL we had before is indeed called image
// everything has the same format as before
// we want everything to have the same names throughout the entire application
// we want to call this function in the controller
// in the controller, then, we will create a new function above const init = function () that will be like a new controller
// this one will also need to be an asynchronous function
// as always, we'll add a try catch block and log the error
// here, in try, we want to call the loadSearchResults we just built with model.loadSearchResults
// here, too, we'll need to pass in the query but, for now, we'll do that manually
// we also need to await this
// but we don't store any results because, like the loadRecipe function, this one also doesn't return anything
// it only manipulates the state
// we should be able to console.log the error in the controller and still get access to the results
// first, we need to call this function:
// console.log(state.search.results)
// later, we'll hook this up to an event listener
// we get status not defined because it needs to be model.state.search.results
// and now our log show 59 search results for pizza
/*
const controlSearchResults = async function() {
  try {
    await model.loadSearchResults('pizza')
    console.log(model.state.search.results);
  } catch(err) {
      console.log(err);
    }
};
controlSearchResults();
*/
// instead of only searching for pizza, we want to get our query from the input field on the website search page
// we also want to start the process of loading the search results
// we only want that to happend when the search button is clicked
// let's create a view only for the search part -- the search field, the search button -- and then another, different view to render the search results
// it's a good idea to keep every view really focused, especially as they're in different places
// this view isn't going to render anything
// instead, it will give us the content of the search input field
// getting that input data has to do with the DOM
// so it should be in a view and not in a controller, correct?
// if we want to be lazy, we could select the element we want, get the value, and then use that as our query, but this is clearly about the DOM
// in order to follow our architecture, we'll create a new view: searchView.js
// just as before, we'll create a class called SearchView
// we won't export that class but rather an instance, so an object created by that class
// without passing in any data:
// export default new SearchView();

// as before, we'll have a parent element
// we'll set that to #parentEl = document.querySelector();
// in the HTML, we have the entire form called search which has the input field and the search button -- this is the element to select, the one with the class of search, so .search
// we'll set that to #parentEl = document.querySelector('.search');
// again, this class isn't going to render anything
// all we want is to get the query and eventually to listen for the click event on the button
// let's create a method we will call from the controller called getQuery
// all this will do is return this.#parentElement -- that's going to be the search
// from there, we want to select the input field with the class search__field
// we'll select this child element using a querySelector
// then simply get the value of that
/*
 getQuery() {
  return.this.#parentEl.querySelector('.search__field').value;
 }
*/
// we could have written this exact same code here in the controller instead of in searchView
// but that wouldn't make any sense, as the controller isn't concerned about the DOM at all
// we don't want to have any DOM elements in the controller; in fact, we don't even want to know what the DOM looks like
// to get the searchView into the controller, we can add, third from the top of the code:
/*
import * as model from './model.js';
import recipeView from './views/recipeView.js;
import searchView from './views/searchView.js;
*/

// then we can get that query by saying searchView.getQuery();
// of course, there may be no query, in which case, let's add aanother guard clause
// if no query, return immediately: 
// if(!query) return;
// await will be changed from looking for 'pizza' to query
/*
const controlSearchResults = async function() {
  try {
    const query = searchView.getQuery();
    if(!query) return;

    await model.loadSearchResults(query)
    console.log(model.state.search.results);
  } catch(err) {
      console.log(err);
    }
};
controlSearchResults();
*/
// because the controller function runs right in the beginning when the application loads, before there is a search value, there can be no result
// in order to make this work, we need to listen for the event of clicking the search button or submitting the search form
// only on those events do we want to call this controller function
// in order to do that, we'll once again use the publisher subscriber pattern, which we did here:
// recipeView.addHandlerRender(controlRecipes);
// we will listen for the event in searchView and then pass the controller function -- the handler function -- into the method we'll build here
// so this addHandler, a search method, is going to be the publisher and the search results function is going to be the subscriber
// we'll take our parent element and add the event listener to it
// we won't be listening to the submit button but the entire form for the submit event
// this will then work no matter if the user clicks the submit button or hits enter while typing the query
// we can't call the handler immediately as we need to first prevent the default action -- otherwise, the page is going to reload
// so, e.preventDefault();
// only after that can we call the handler function
/*
  getQuery() {
    return.this.#parentEl.querySelector('.search__field').value;
  }

  addHandlerSearch(handler){
    this.#parentEl.addEventListener('submit', function(e) {
      e.preventDefault();
      handler();
    });
  }
*/
// all we have to do now is call this method in pass in that function
// let's do that at the beginning:
/*
const init = function() {
  recipeView.addHandlerRender(controlRecipes);
  searchView.addHandlerSearch(controlSearchResults);
};
init();
*/
// in the HTML search field, if we try 'pizza', we get 59 data as search results, the exact same ones we had previously
// if we try 'avocado', we get 39 search results all with 'avocado' in the title
// after we submit the search, we should clear out the search field
// let's add another small method for that in the view, below getQuery()
// this encapsulates it nicely inside of searchView
// for simplicity, as it's barely one line of code, it could be in the controller,but we want to keep everything separated
// that will make it so much easier and better to add features in the future
// then we set getQuery() to empty:
/*
  clearInput() {
    this.#parentEl.querySelector('.search__field').value = '';
  }
*/

// add comment to code to make it easier to understand in the future:
/*
const controlSearchResults = async function() {
  try {
    // 1) Get search query
    const query = searchView.getQuery();
    if(!query) return;

    // 2) Load search results
    await model.loadSearchResults(query)

    // 3) Render results
    console.log(model.state.search.results);
  } catch(err) {
      console.log(err);
    }
};
// right now our rendering is only a console.log
// but in 1) when we get a search query, we can immediately also clear it afterwards
// or, in fact, in order to keep this controller even simpler, we can do that right in the getQuery method in searchView.js
// we can make this clearInput method private, so we're not going to use it outside
/* 
  #clearInput() {
      this.#parentEl.querySelector('search__field').value = '';
  }
*/
// call the clear input method
// first, we need to store the query
// then we return the query
/*
  getQuery() {
    const query = this.#parentEl.querySelector('.search__field').value;
    this.#clearInput();
    return query;
  }
*/
// in the HTML page search field, we enter "pasta"
// the field is then cleared
// and in the console we then get 45 results about pasta, so it works fine
// in the next section, we will implement a second view that will render all the search results in the HTML page sidebar


// Implementing Search Results - Part 2

// let's now render the search results by creating a new view
// we want to create a resultsView
// this will contain a render we can call with the search results -- that's the data that will be taken in 
// we also want to have a render method which will render the data to our user interface
// we'll create the resultsView.js
// and, within it, the class Results View
// this view will be similar to recipeView.js
// we'll have a parentElement, data, messages
// we'll need the same render method, renderSpinner
// we'll need to display the spinner while the data is being fetched, in this case, the search results
// we might also need to render an error
// it's time to create a parent class
// this will allow us to reuse all current methods on all view, that is, on all objects created through all the view classes
// therefore, in views, create View.js
// in View, let's create a new class called View and immediately export it
// let's make it a default export
// we'll be exporting the class itself because we're not going to create any instances of this view -- we'll only use it as a parent class of all the other child views
// in recipeView, let's import that parent class at the very top:
// import View from './View.js';
// don't even need the .js at the end, but nice to keep it there for consistency
// from recipeView to View, we can copy everything that should be common to all the views of that parent class
// one thing that needs to be changed:
// with Parcel and Babel, inheritance between truly private fields and methods doesn't reallly work yet
// it was nice to use the native JS way of protected methods and properties, but we can't really use it anymoe
// might be possible in the future, but for now, we have to go back to protected fields and methods:
// swap out ".#" for "._"
// and change method names from # to _, from truly private to only protected using the underscore convention
// we'll be extracting the View class elements from the RecipeView class
// we'll need all the render methods
// everything except methods for generating the markup because that will be unique for every single view
// also the handler will be unique to each view
// after creating View, rendering a spinner, for example, will be really easy
// all the view will have that method and be able to call it thanks to the parentElement property in each view
// it will know too which element it should attach the spinner because the parentElement will be unique to every single view
// move searchView renders to View
// now in recipeView need to extend RecipeView:
// class Recipe View extends View
// as icons is not defined in View, we'll have to:
// import icons from 'url:../../img/icons.svg';

// without any code yet in the resultsView, we'll already be able to add a spinner to the search results
// first, we need to import the View
// import View from './View.js';
// ResultsView is just another child class of View
// parentElement should be the results element in the index, an unordered list
/* 
class ResultsView extends View {
  _parentEl = document.querySelector('.results');
}
*/
// then, in resultsView.js, we have to export default as before and a new instance of this view
// this way, there can only be one ResultsView
// export default new ResultsView();
// then, here in controller, we can immediately import that without having to create the instance manually:
// import resultsView from './views/resultsView.js';
// now we should be able to display the spinner
// let'd do that at the very beginning:
/*
const controlSearchResults = async function()  try {
  resultsView.renderSpinner();
}
*/
// parentEl is incorrect; should be parentElement spelled out, so to correct:
/* 
class ResultsView extends View {
  _parentElement = document.querySelector('.results');
}
*/
// now we have a nicely loading spinner with our search results
// all without writing any new code as it's now inheriting that method from its parent class
// if we log the resultsView and enter a search term in the HTML, we can see the whole prototype chain in the console
// we see the parent element
// we don't have any methods already in the class, but we do in the parent class:
// render, renderError, Spinner, and Message

// it's time to create the generateMarkup method in the resultsView
// all the child views should have this method in the View as the render method relies on that
// this.generateMarkup needs to exist in order for the render method to be able to create the markup and insert that HTML into the DOM
// let's create that preview as a template literal in resultsView
// we need to put our data here, but where are those search results?
// with all of the structure, it might be hard to follow where it is
// we'll start by calling the render method and logging the search results
// additionally, we also want resultsView.render because like renderSpinner, resultsView also inherits render
// then, into that, we pass whatever we want to be rendered in the controller:
// resultsView.render(model.state.search.results);
// 
/*
  _generateMarkup() {
    return `
      <li class="preview">
            <a class="preview__link preview__link--active" href="#23456">
              <figure class="preview__fig">
                <img src="src/img/test-1.jpg" alt="Test" />
              </figure>
              <div class="preview__data">
                <h4 class="preview__title">Pasta with Tomato Cream ...</h4>
                <p class="preview__publisher">The Pioneer Woman</p>
                <div class="preview__user-generated">
                  <svg>
                    <use href="src/img/icons.svg#icon-user"></use>
                  </svg>
                </div>
              </div>
            </a>
          </li>
    `
  }
*/
// then, in the render in View.js, we see that it takes this data and puts it into this._data:
/*
render(data) {
  this._data = data;
}
*/
// if, in resultsView, we log this._data, we should see that it is taking the data from the search results
// we also see something appearing: the pre-formatted HMTL, since the method there is already returning it
// and the view then takes that data and renders it in the user interface
// let's now create this method
// this is an array, so we'll need to loop over it
// in fact, we don't want to simply return this, but we want to return a whole string containing one of these elements for each of the search results in the array
// we'll return this._data and then map over it
// we did that before with the ingredients where, at the end, we joined everything together so there would be a string we returned
// return this._data.map().join('');
// we could put this code into the map function, but instead, we'll create another method down here to make this cleaner
// we move the return preview code from _generateMarkup() to here:
/* 
_generateMarkupPreview() {
  return `
      <li class="preview">
            <a class="preview__link preview__link--active" href="#23456">
              <figure class="preview__fig">
                <img src="src/img/test-1.jpg" alt="Test" />
              </figure>
              <div class="preview__data">
                <h4 class="preview__title">Pasta with Tomato Cream ...</h4>
                <p class="preview__publisher">The Pioneer Woman</p>
                <div class="preview__user-generated">
                  <svg>
                    <use href="src/img/icons.svg#icon-user"></use>
                  </svg>
                </div>
              </div>
            </a>
          </li>
    `;
}
*/
// now we need to fill it with real data: id, image, publisher, and title
// to start, we need the id here in order to build the link so when we click it, that will change the hash in the URL, which, in turn, will trigger the loading of a recipe
// first, we need to pass in the result:
// _generateMarkupPreview(result)
// then we set up the result.id:
// <a class="preview__link preview__link--active" href="#${result.id}">
// then the result.image:
// <img src="${result.image}" alt="Test">
// the result.title:
// <h4 class="preview__title">${result.title}</h4>
// then here the publisher:
// <p class="preview__publisher">${result.publisher}</p>
// we'll need to replace the icons in all of them, too:
// first, we'll import them:
// import icons from 'url:../../img/icons.svg';
// then we'll place them here:
// <use href="${icons}#icon-user"></use>
// testing this, we see that it works:
// we now get exactly the recipe on which we're clicking
// for example, when Pizza Casserole is clicked, the ID in the URL is changed
// as is the recipe appearing in the HTML view
// to fix icon, we need to take away this class of active in _generateMarkupPreview from:
// <a class="preview__link preview__link--active" href="#23456">
// leaving:
// <a class="preview__link" href="${result.id}">
// we also need to take away this class for now:
/*
  <div class="preview__user-generated">
    <svg>
      <use href="src/img/icons.svg#icon-user"></use>
    </svg>
  </div>
</div>
*/
// <img src="${result.image}" alt="${result.title}" />
// <h4 class="preview__title">${result.title}</h4>

// we see the state we had here before is gone, so let's activate the hot module reloading right below the last import in the controller
// remember with parcel we can do this:
/* 
if (module.hot) {
  module.hot.accept();
}
*/

// as state now persists, we can delete the user icon from the recipeView:
/*
            <svg>
              <use href="src/img/icons.svg#icon-user"></use>
            </svg>
*/
// with state persisting, we will not be re-rendering what's already in place

// what happens when we search for something that doesn't exist?
// enter "fsfsdfsfdef"
// we still get a success
// we also still get the data, but the recipe array is now empty
// the array is also empty coming from the state
// in this case, we want to render an error message saying there is no result for that query
// we start by creating an error message in resultsView below _parentElement saying there was no result for that query:
// _errorMessage = 'No recipe found for your query! Please try again ;)';
// how will we display this errorMessage on the parentElement?
// we could do that here in generateMarkup by checking if the array is empty, and if it is, rendering the errorMessage

// however, we can also do that directly in the render method in the View, automatically, right as we receive the data -- that makes more sense
// so, right when the render method is first called and first receives the data, we can immediately check if the data exists
// up until now, we only assumed there was data with which we can generate some markup
// as always, it's a good idea to check if the data exists
// that's true no matter if we receive a simple object or an entire array of objects, which is the case of the results
// let's add a guard clause in View directly under render(data):
// if (!data) return this.renderError();
// if there's no data, we want to immediately return and render the error -- we can do all that in one line
// we don't have to pass in any message because we automatically get the message from this._errorMessage

// however, with our current case, this check isn't enough because we do, in fact, get data
// it's just an empty array, so in this case we want to treat the empty array as though we received no data
// current set-up only works for undefined and null
// now we want to check if the received data is an array and is empty
// we do that by saying if there is no data or if the data is an array and it's empty
// we use a helper function on the Array constructor, isAarry, to check that out
// if it's an array and its data.length is zero, exit this function immediately and render the error
/*
if (!data || (Array.isArray(data) && data.length === 0)) return this.renderError();
*/

// testing in HTML app with pizza as search term works, as there are results
// testing with sadsafsdfdf as search term also works, as there are no results but we get our error message of "No recipes found for your query! Please try again ;)"

// we implemented the event that the user searches
// we asynchronously loaded the search results and rendered them to our user interface
// with that, we're done


// Implementing Pagination - Part 1

// we have 59 results for the search term pizza but they're all displayed at once
// not user friendly at all
// in our demo application, we only have 10 results on a page
// we can then go to the next page and get the next 10 results
// that's what we have to figure out how to create
// let's think about what we have to do here
// remember, it's the control search results function that are responsible for rendering the search results here:
// model.states.search.results
// let's create a function that will take in the page we want to render and then only return the results we want to render on that page
// let's call this new function getSearchResultsPage in the model and also export it:
// export const getSearchResultsPage 
// this isn't going to be an async function because we already have the search results loaded at this point
// when we call this function, all we want is to reach into the state and get the data for the page being requested
// export const getSearchResultsPage = function(page) {}
// what we will return is a part of the results, which is the array above in the model
// and then we want to return only a part of it, so that's a slice
// for the first page, we want to return results one to ten
// in zero-based array numbering, that's zero to nine
// we'll create a start variable set to zero for now
// and we'll create an end variable set to nine
/*
export const getSearchResultsPage = function(page) {

  const start = 0;
  const end = 9;

  return state.search.results.slice(0, 9)
}
*/
// we don't want to hard code these values
// rather, we want to calculate them based on the page
// we want to start at a certain point and end at a certain point
// but we want to calculate these values dynamically
// the easiest way is to take the page number, subtract one, then multiply it by the number of results we want on the page
// if we request page one, that's one minus ones, zero, and zero times 10 is zero
// for the end parameter, page one times 10 is 10, and the slice method doesn't include the last value we pass in, so 10 gets us to nine
/*
const start = (page - 1)
const end = page * 10;

return state.search.results.slice(start, end);
*/
// now let's refactor this code
// this is important data about our application and so should go into the state
// let's call that resultsPerPage and set it to 10:
/*
export const state = {
  recipe: {},
  search: {
    query '',
    results: [],
    resultsPerPage: 10,
    },
};
*/
// below, instead of 10, we'll have:
// const end = page * state.search.resultsPerPage;
// we can do even better, as the 10 value for resultsPerPage in the state above look like a magic number, coming out of nowhere
// in our configuration file, we can create another constant to export that value
// if, at some future point, we want to change the results we want per page, we can come to the config file and do that
// export const RES_PER_PAGE = 10;
// let's import this into model
// import { API_URL, RES_PER_PAGE }
// back in our controller, previously we pulled results this way:
// resultsView.render(model.state.search.results);
// now, we only want some results, so we can call the new function we created to start wit page one:
// resultsView.render(model.getSearchResultsPage(1));
// when we now test this with a live search, instead of 59 results, we now only get 10
// be aware, if you don't see a change in the results with this test, you may need to stop and start Parcel
// testing pages two and three returns new results
// may have to turn off hot module reload to give run a clean test
// to finish this part, in model, we should store the incoming page number in the state because later it'll be important, when we display the page number, to know which page we're on
/*
export const getSearchResultsPage = function (page) {
  state.search.page = page;
}
*/
// we can set the page to one by default
/*
export const state = {
  recipe: {},
  search: {
    query: '',
    results: [],
    page: 1,
    resultsPerPage: RES_PER_PAGE,
  }
};
*/
// finally, we can make this even better by saying that by default, the page should be that default
// if we don't pass anything into the page, the page will become the default
/*
export const getSearchResultsPage = function (page = state.search.page) {
  state.search.page = page;
}
*/
// in controller, then, we can remove the 1 we had before:
// resultsView.render(model.getSearchResultsPage());
// and we still get our 10 results upon entering our search term


// Implementing Pagination - Part 2

// we will finish building the pagination feature
// let's think about some different scenarios
// the buttons we want to render in the app are not always the same
// in our first scenario, we're on page one; therefore, only the next button is showing -- there is no button to go back
// second scenari: if we had less than 10 results -- only one search results page -- there's be no buttons ata all
// third scenario: on another page that isn't the first, we'd have a button to go back and another to go forward
// fourth scenario: if we're on the last page of the search results, then we only have a back button
// since we have to account for all of these different scenarios, let's implement a new view for this pagination
// in views, we create a new file called paginationView.js
// let's copy code to it from resultsView to modify:
/*
import View from './View.js';
import icons from 'url:../../img/icons.svg';

class PaginationView extends View {
    _parentEl = document.querySelector('.pagination');
}
*/
// the div element with a class of pagination already contains the template with back and next page buttons
// for now, let's complete the setup
// just as all other classes, we have to have  a generate markup method here
// this is the method the render method will call in order to generate the markup of the view we're working on
// every view that renders something to the user interface needs a generate markup method
/*
class PaginationView extends View {
    _parentEl = document.querySelector('.pagination');

    _generateMarkup() {
      // Page 1 and there are other pages

      // Page 1 and there are no other pages

      // Last page

      // Other page
    }
}
*/
// we'll now account for the four scenarios in generateMarkup
// what data do we need to figure out if we're on page one and if there are other pages?
// we'll need the entire search object from the state object in model
// it contains all the search results, the current page, and the resulsts per page
// we'll need all this data to compute which buttons should be displayed
/*
search: {
  query: '',
  results: [],
  page: 1,
  resultsPerPage: RES_PER_PAGE,
}
*/
// in controller, let's call the render function so we can parse the data we need and can then use it
// when do we actually want to display the pagination?
// right at the moment we're also displaying the search results
// we get the search query, load the search results, render the results, then also render the initial pagination buttons
// we need to export this view from paginationView so we can import it into the controller:
// export default new PaginationView();
// import PaginationView from './views/paginationView.js';
// that view has a render method on it that we put into the controller:
// paginationView.render(model.state.search);
// now, through the magic of the view class, we now get access to this data we just passed in, this._data = data, which is now the entire search results object 
// in order to figure out if we're on page one and there are other pages, we need to know how many pages there are
// so, in paginationView under _generateMarkup, we'll compute that
// we need the number of results divided by the number of results per page
// for example, 60 results with 10 results per page would mean six pages
// the number of results comes from this._data.results
// results (in model) is the entire array that contains all the search results
// we then divide that by results per page, the configuration constant that we previously set to 10
// const numPages = this._data.results / this._data.resultsPerPage
// when we log numPages to the console, we get NaN, not a number -- why?
// upon examination, this._data.results is the entire array, whereas what we want is the numerical value of the length of the array:
// const numPages = this._data.results.length / this._data.resultsPerPage
// when we log this, we get 5.9 pages, which we want to rund the next highest integer
// for that we use Math.ceil to make the 5.9 six
// const numPages = Math.ceil(this._data.results.length / this._data.resultsPerPage);
// let's do a check here
// if(this._data.page === 1);
// in paginationView, if we're currently on page one, it's very important that we actually have the current page in this state whenever the getSearchResultsPage method is being called with some value
// we're testing if we're on page one and there are other pages
// that means the current page needs to be less than the number of pages, or
// the number pages, numPages, is greater than one, which is our first check
// if(this._data.page === 1 && numPages > 1);
// let's return this string of page 1 and others because we know that this will then get printed
/* 
if(this._data.page === 1 && numPages > 1) {
  return 'page 1, others';
  }
*/
// being on the last page means that the current page is the same as the number of pages
// so data.page is equal to the number of pages
/* 
if(this._data.page === 1 && numPages > 1) {
  return 'page 1, others';
  }

  if(this._data.page === numPages) {}
*/
// in the current exmaple we have six pages
//  if the current page is number six, that means we're on the last page
// so let's then return last page:
/*
  if(this._data.page === numPages) {
    return 'last page'
  }
*/
// and the other page: means that the current page is less than the number of pages
/*
  if(this._data.page < numPages) {
    return 'other page'
  }
*/
// if none of the above scenarios is met, that means we are on page one and there are no other pages
// in which case, we can only return one page
// return 'only 1 page'
// in the case of the 'last page' calculation
// if(this._data.page === numPages)
// but that's not really true
// if we only had one, numPages would be one, then all the above would be true, so numPages also needs to be greather than one
// if(this._data.page === numPages && numPages > 1)
// to return 'last page'
// if we test being on page 2 using:
// resultsView.render(model.getSearchResultsPage(2));
// we then see other page rendered in the application when we enter in a search term

// now let's create the markup
// grab from HTML the code for going to the previous page
// we want this, for example, when we need that one button when we're on the last page
/*
if(this._data.page === numPages && numPages > 1) {
  return `
    <button class="btn--inline pagination__btn--prev">
      <svg class="search__icon">
        <use href="src/img/icons.svg#icon-arrow-left"></use>
      </svg>
      <span>Page 1</span>
    </button>
  `;
}
*/
// what is the page we want to go to here?
// <span>Page (number)</span>
// we need this number
// that page is the current page minus one, so:
// <span>Page ${this._data.page - 1}</span>

// we're using this._data.page a lot, so let's store it in a variable, below _generateMarkup() near the top of paginationView:
// const curPage = this._data.page;
// let's replace this._data.page with curPage everywhere

// replace the icons:
// <use href="${icons}#icon-arrow-left"></use>

// on Page 1, we need the opposite
// only one button, but one that takes us to the next page
// grab markup from index:
/*
<button class="btn--inline pagination__btn--next">
  <span>Page 3</span>
  <svg class="search__icon">
    <use href="src/img/icons.svg#icon-arrow-right"></use>
  </svg>
</button>
*/
/*
if(this._data.page === numPages && numPages > 1) {
  return `
    <button class="btn--inline pagination__btn--next">
      <span>Page 3</span>
      <svg class="search__icon">
        <use href="src/img/icons.svg#icon-arrow-right"></use>
      </svg>
    </button>
  `;
}
*/
/*
if(this._data.page === numPages && numPages > 1) {
  return `
    <button class="btn--inline pagination__btn--next">
      <span>Page ${curPage + 1}</span>
      <svg class="search__icon">
        <use href="${icons}#icon-arrow-right"></use>
      </svg>
    </button>
  `;
}
*/

// for the Other page, we want to have the markup for both buttons
// first the button to go back:
/*
if(curPage < numPages) {
  return `
    <button class="btn--inline pagination__btn--prev">
      <svg class="search__icon">
        <use href="${icons}#icon-arrow-left"></use>
      </svg>
      <span>${curPage - 1}</span>
    </button>
  `;
}
*/

// and then also add the button to go forward:
/*
if(curPage < numPages) {
  return `
    <button class="btn--inline pagination__btn--prev">
      <svg class="search__icon">
        <use href="${icons}#icon-arrow-left"></use>
      </svg>
      <span>${curPage - 1}</span>
    </button>
    <button class="btn--inline pagination__btn--next">
      <span>${curPage + 1}</span>
      <svg class="search__icon">
        <use href="${icons}#icon-arrow-right"></use>
      </svg>
    </button>
  `;
}
*/

// and then we're on Page 1 when we return nothing because we don't want to render any button
// if there are no other pages, there's nowhere to go
/*
return 'only 1 page'
*/

// testing:
// page 1 renders Page 2 button
// page 4 renders Page 3 back and Page 5 forward buttons
// last page renders only Page 5 back button and no forward button

// next, we need to add an event listener to the buttons so we can go to them and see them displayed
// button code is common across these scenarios and could be refactored via generate markup button method, but that will be left as a personal challenge
// here we'll go straight to adding the event listener
// as before in recipeView, we'll be using the publisher subscriber pattern
// we'll create a publisher -- a function that is listening for the event -- which receives a handler function, in our case a controller 
// we'll then be able to listen for the vent in the view where it makes sense, while being able to handle the event from the controller
// let's add that method here:
/* 
addHandlerClick(handler) {
}
*/
// here we're going to use event delegation because there are going to be two buttons but we won't want to listen to each individually
// instead, we'll add the event listener to the common parent element
/* 
addHandlerClick(handler) {
  this._parentElement.addEventListener()
}
*/
// this time we're listening for a click
// and we have a function, because we can't immediately call the handler coming in because, first, we need to figure out which button was clicked based on the event
/* 
addHandlerClick(handler) {
  this._parentElement.addEventListener('click', function(e) {
  })
}
*/
// so that's event delegation
// we create a button element and select the closest button element to the clicked element
// if the clicked element is the e.target we then use closest, which is an amazing method
// here we will look for the element with the class btn--inline
// the closest method is a bit like query selector, only instead of searching down the tree for childern it looks up for parents
/*
addHandlerClick(handler) {
  this._parentElement.addEventListener('click', function(e) {
    const btn = e.target.closest('btn--inline')
  })
}
*/

// to see that this works, let's now create our controller above const init
// this controller will be executed whenever a click happens on one of the buttons
/*
const controlPagination = function() {
  console.log('Pag controller');
}
*/
// to const init we'll now add:
// paginationView.addHandlerClick();
// calling addHandlerClick in paginationView will, in turn, call addEventListener so we can start listening for the click event on this._parentElement
// test through addHandlerClick in paginationView:
// add console.log(btn)
// add handler();
// then, when you click on previous page button in the HTML:
// we're still on that previous page
// btn element logs to the console
// the handler function ran which then also logged 'Pag controller' to the console

// problem: when we click on the page 5 button, how will JS know it should display the results of page number 5?
// we need to establish a connection between the DOM and our code
// we can do that using custom data attributes
// we can create a data attribute on each of the buttons indicating which page we want to display
// for Page 1 and there are other pages:
/*
        if(curPage === 1 && numPages > 1) {
            return `
              <button data-goto="${curPage - 1}" class="btn--inline pagination___btn--next">
                <span>Page ${curPage + 1}</span>
                <svg class="search__icon">
                <use href="${icons}#icon-arrow-right"></use>
                </svg>
              </button>
            }
*/

// for last page it is:
/*
        if(curPage === numPages && numPages > 1) {
            return `
              <button data-goto="${curPage - 1}" class="btn--inline pagination___btn--prev">
                <svg class="search__icon">
                  <use href="${icons}#icon-arrow-left"></use>
                </svg>
                <span>Page ${curPage - 1}</span>
              </button>
            `;
          }
*/

// for other page it is:
/*
        if(curPage < numPages) {
            return `
            <button data-goto="${curPage - 1}" class="btn--inline pagination__btn--prev">
                <svg class="search__icon">
                    <use href="${icons}#icon-arrow-left"></use>
                </svg>
                <span>${curPage - 1}</span>
            </button>
            <button data-goto="${curPage + 1}" class="btn--inline pagination__btn--next">
                <span>${curPage + 1}</span>
                <svg class="search__icon">
                    <use href="${icons}#icon-arrow-right"></use>
                </svg>
            </button>
        `;
    }
*/

// we can get that number by setting up in paginationView under addHandlerClick(handler):
// const goToPage = bthn.dataset.goto;

// first, we need another guard clause -- if there is no button, return immediately -- under const btn in paginationView:
// if (btn) return;

// we can take the number, pass it back to the controller
// then, in the controller, we can finally use it to render the results on the page we want using the getResultsPage method:
/*
const goToPage = +btn.dataset.goto;

handler(goToPage);
*/
// we start in paginationView by passing 

// our handler in the controller now needs to accept this value (above const init function):
/* 
const controlPagination = function(goToPage) {

}
*/

// finally, what should happen in the UI once we click the Page 5 button?
// we should get the search results for Page 5 rendered
// new buttons should be rendered, too
// the bottom left button should change to Page 4
// the bottom right to Page 6

// to render new results and new pagination buttons in the controller:
/* 
const controlPagination = function(goToPage) {
  
  resultsView.render(model.getSearchResultsPage(goToPage));

  paginationView.render(model.state.search);
};
*/
// when we get search results with this new page, say 4, then in the model state.search.page gets updated with that new value
// state.search.object is then different and that is the object we then pass into rendering the new pagination

// this works because render will overwrite the markup that we there previously
// that's because we have the clear method in place in the view

// let's clean up the code a little in paginationView:
/*
            const goToPage = +btn.dataset.goto;
            handler(goToPage);
*/


// Project Planning 2

// core functionality is what we see in our flowchart:
// search functionality, displaying pagination, displaying any selected recipe
// let's think about how we'll implement our next features
// based on our user stories, our next feature was a functionality for changing the servings of a displayed recipe
// should be quite easy:
// all we have to do is listen for and handle events on the change servings buttons
// then update the recipe and render it again

// the next feature is the bookmarking functionality
// a little bit more complex to implement
// whenver the user bookmarks a recipe we want to then render that bookmark in a special bookmarks panel
// we also want to update the button in the recipe and rerender the recipe
// whenever a user clicks a bookmark that's the other event that we want to render that a recipe has been clicked
// here will need two events
// we want to be able to store this personalized bookmark data in the browser and read it back when the page is loaded the next time
// whenever there's a new bookmark, we store all it with all the other bookmarks in local storage, then we load all the bookmarks back from local storage and render them


// Updating Recipe Servings

// add another controller in controller:
/*
const controlServings = function() {

}
*/
// we keep calling these functions "controllers" because we're using the model-view-controller pattern
// they could be called handlers, because in the end that's what they are -- event handlers that will run whenever some event happens
// in this case, this controller will be executed when the user clicks one of the HTML buttons to increase or decrease the servings
// that will increase the other numbers in the recipe and adjust all of the ingredients
// the controller will be very simple
// we'll have to make it update the recipe servings in the state, update the underlying the data
// then update the recipe view
// then update the recipe view as that view will be affected by controlling the servings
// in this case, we have no servings view, because these buttons and everything that happens when we click on them is already in the recipe view
// in the model we'd like to have a method which does that for us
// as always, we don't want to manipulate data in the controller
// instead, we delegate that task to the model, which is all about the data
// in model, we'll want to have a method called update servings into which we can pass the new servings:
/*
(in controller)
model.updateServings(6);
*/
// let's now go to the model and implement this (at the bottom):
/*
export const updateServings = function(newServings) {}
*/
// this function will take in the number of new serivngs
// then reach into the state and the recipe ingredients then change the quantity of each ingredient

// each ingredient is an object and contains the quantity
// we want to do something for each of these ingredients, but we don't want a new array
// in each iteration of the foreach loop we have the current ingredient
// ing.quantity should become something new
/*
export const updateServings = function(newServings) {
  state.recipe.ingredients.foreach(ing => {
    ing.quantity = 
    });
};
*/
// how do we calculate this new quantity?
// new quantity equals old quantity times new servings divided by old servings
/*
export const updateServings = function(newServings) {
  state.recipe.ingredients.foreach(ing => {
    ing.quantity = (ing.quantity * newServings) / state.recipe.servings;
    });
};
*/
// now that are changing all the ingredients, in order to finish, we also need to update the servings in the state
// if we tried to update the servings twice, by the second time, we'd still be using the old value of the two servings
// so we need to update the value in state
// we are doing it at the end of the function because otherwise we couldn't preserve this original value in state.recipe.servings
// state.recipe.servings = newServings;

// then we need to update the recipe view
// we will overwrite the complete recipe, basically, render it again
// exaclty, what we had higher up in the code in control recipes, taking the recipe out of the state and then rendering it
// (just above const init in controller)
// recipeView.render(model.state.recipe);
// correct foreach to forEach:
/*
export const updateServings = function(newServings) {
  state.recipe.ingredients.forEach(ing => {
    ing.quantity = (ing.quantity * newServings) / state.recipe.servings;
    });
};

// secondary problem:
// not taking into account the async nature of our application
// we're trying to control the servings after registering handler functions
// as of that time, though, no recipe has yet arrived from the API, so state.recipe is not yet defined
// we're then trying to read ingredients from a recipe that doesn't exist
// this is a great demonstration of a pitfall of working with Asynchronous JS
// solution is to test after we control the recipes, following:
// recipeView.render(model.state.recipe);

// we want the controller to run whenever we click one of the buttons in the recipe view
// we'll create a new event listener in the recipe view where these buttons already exists
// in recipeView, under addHandlerRender, we'll create a new method:
/* 
addHandlerUpdateServings(handler) {
  this._parentElement.addEventListener('click', function(e) {
    const btn = e.target.closest('.btn--tiny')
  })
}
*/
// best way is to once again do event delegation
// we already have the parent element and can listen for events on it, then check if the click target is one of its buttons
// with event.target, the clicked element, we use the closest method, looking for elements with the button tiny class
// thsi is important because the user might click on the svg element instead of the button itself, and the closest method look for the closes tiny button
// if we're clicking outside of any of these buttons, then this closest method won't return an element but will return null -- we need to check for that, like before: if no button, then return
/* 
addHandlerUpdateServings(handler) {
  this._parentElement.addEventListener('click', function(e) {
    const btn = e.target.closest('.btn--tiny');
    if (!btn) return;
  })
}
*/
// now we need to connect this with a controller
// in controller, under const init and regit below recipeView.addHandlerRender:
// recipeView.addHandlerUpdateServings(controlServings);
// call handler in recipeView following if (!btn) return

// we don't want this controller to be the source for what should be the next number of servings
// that should come from the view because that's where the user is updating the servings
// to keep the controller as flexible as possible we can pass in newServings into updateServings
/*
const controlServings = function (newServings) {
  model.updateServings(newServings);
}
*/
// in the function, how will we determine the new servings:
// once again, we'll need to connect the user interface with the code
// for that, we ue the special data properties
// we'll go to our buttons in recipeView and add a new property so we can read the value from the add event listener of that property
// we want the current servings minus one
/*
<button class="btn--tiny btn--increase-servings" data-update-to="${this._data.servings - 1 }">
*/
// for the other button:
/*
<button class="btn--tiny btn--increase-servings" data-update-to="${this._data.servings + 1 }">
*/
// change confusing name of both buttons from:
// "btn--tiny btn--increase-servings"
// to:
// "btn--tiny btn--update-servings"
// btn__tiny is a class that is about styling and btn--update-servings is about functionality
// let's use the latter instead in addHandler UpdateServings:
// const btn = e.target.closest('.btn--update-servings');  

// now we can read that value:
// const updateTo = btn.dataset.updateTo;
// it's in camelCase because when there's a dash in the property name, that will be converted to camelCase notation
// we can use destructuring to make the code cleaner:
// const { updateTo } = btn.dataset;
// we need to convert btn.dataset to a number:
// const { updateTo } = +btn.dataset;
// above produces undefined in console, so have to remove destructuring:
// const updateTo - +btn.dataset.updateTo;

// button to reduce number of servings keeps going to and below zero -- handler needs a check on that condition
// if (updateTo > 0) handler(updateTo);

// let's restore the destructuring we had previously:
// const { updateTo } = btn.dataset;
// as updateTo is now a string, we'll convert that here:
// if (+updateTo > 0) handler(+updateTo);

// challenge:
// we're still updating entire view at once by rendering it again
// this takes time, especially downloading the image
// in the next lecture, we'll develop a simple algorithm to only update the DOM in where we want to update the markup:
// only the numbers of servings and quantitities, or example, leaving everything else


// Developing a DOM Updating Algorithm

// having to re-render the entire view and all of its HMTL elements will create unnecessary work and put too much strain on the browser
/ let's create an update method we can use in this situation
// instead of calling the render method in the controller, we want to call the update method
// in place of:
// recipeView.render(model.state.recipe);
// we create:
// recipeView.update(model.state.recipe);
// the update will still need all the data like the render, but it'll only update text and DOM attributes without re-rendering the entire view
// we want this update method available in all the views as we'll use it in multiple situations in our project, not just to update the servings
// we'll call it update and it will receive some data:
// update(data) {}

// let's grab the check from render and also the new data
// because, once we update the data, we then want the view's data to become that new data
/* 
update(data) {
  if (!data || (Array.isArrya(data) && data.length === 0))
    return this.renderError();

  this._data = data;
}
*/
// we also need to generate some new markup as if we want to render a new view, even though we're just going to update the markup
// we still need the entire markup to compare to the old one
// in this method, we'll create new markup but not render it:
/* 
  this._data = data;
  const newMarkup = this._generateMarkup;
*/
// comparing the new HTML to the previous HTML, we'll only change the text and attributes that have changed from the old version to the new
// the markup we now have is just a string
// it will be very difficult to compare it to the DOM elements we have on the page
// to fix that, we can use a nice trick to convert this markup string to the DOM object that's living in the memory that we can use for comparison with the actual on the page
// let's first create newDOM:
// const newDOM = document
// then we need to call a function called createRange:
// const newDOM = document.createRange();
// on the range we've created we then call another method called createContextualFragment:
// const newDOM = document.createRange().createContextualFragment();
// this is where we then pass in the string off markup, like a string of HTML:
// const newDOM = document.createRange().createContextualFragment(newMarkup);
// this method will then convert that string into real DOM node objects
// newDOM will become like a big object, a virtual DOM
// not on the page, but in our computer memory
// we can use that DOM as if it were a real one and do something like this:
// we can create newElements that is the newDOM on which we call querySelectorAll and select all the elements in there
// const newElements = newDOM.querySelectorAll('*');

// in order to compare the elements in the actual, on-the-page DOM to the one in memory, we first have to get the actual DOM's elements into our code
// let's select them and call them current elements:
// const curElements = this._parentElement.querySelectorAll('*');

// as const newElements returned a node list, we want to convert new and curElements into a real array using Array.from():
/*
const newElements = Array.from(newDOM.querySelectorAll('*'));
const curElements = Array.from(this._parentElement.querySelectorAll('*'));
*/

// let's now compare newElements and curElements one by one
// we're going to loop over the newElements array
// in its callback function we'll have the current element as newEl and we'll also need access to the current index so we can grab the current element from this arry
// we'll need to loop over the two arrays at the same time
// for that, we'll need the index so we can say the current element is equal to current elements at position i
/*
newElements.forEach((newEl, i) => {
  const curEl = curElements[i];
  });
*/
// how will we compare these two elements, current element and new element?
// there's a handy method available on all nodes: isEqualNode()
// let's use this node to our advantage
// if the new element is not equal to the current element, then we want to change the text content off the current element to the text content of the new
// this updates our DOM only in places where it has changed
/*
if (!newEl.isEqualNode(curEl)) {
  curEl.textContent = newEl.textContent;
}
*/

// this poses a problem now
// the current code replaces the entire container, which doesn't work
// we need to find a way of determining if an element only contains text as that is the only thing we want to replace
// there is a very nice property available on all nodes called nodeValue
// its value will be null if the node is an element, but if it is text then we'll get that content
// so, new element with first child node selected
// this will return a node
// only the first child node will, if it is text, have some kind of thext here, so the text should not be empty yet different from an empty string
// let's also trim any white space here
/*
if (!newEl.isEqualNode(curEl) && newEl.firstChild.nodeValue.trim() !== '') {
  curEl.textContent = newEl.textContent;
}
*/
// let's add some optional chaining as the first child might not always exist:
/*
if (
  !newEl.isEqualNode(curEl) && 
  newEl.firstChild?.nodeValue.trim() !== ''
)
*/

// whenever an element changes, we also want to change its attributes
// let's do that here as well, but not in the conditional block which only executes on elements that contain text
// instead, we only want to change the attributes when the new element is different from the current one
/*
// updates changed TEXT
if (
  !newEl.isEqualNode(curEl) && newEl.firstChild.nodeValue.trim() !== ''
) {
  curEl.textContent = newEl.textContent;
}

// updates changed ATTRIBUTES
  if(!newEL.isEqualNode(curEl))
*/
// we can use the attributes property on an element
// let's convert the object to an array then loop over it and copy all the attributes from one element to the other
// for each of the elements we want to set the attribute using that method
/*
  if(!newEL.isEqualNode(curEl))
    Array.rom(newEl.attributes).forEach(attr => curEl.setAttribute(attr.name, attr.value)
  );
*/

// next feature: when a recipe is selected in the sidebar by clicking on it, we want it to stay selected even when the cursor moves off of it
// we can now use the update algorithm to update the entire sidebar list of search results whenever we click on one of the results
// we start with the results view, where we'll need the logic for marking the current recipe
// the selected link (result) gets a special class: preview__link--active
// we want to give that class to the anchor element if result.id is the same as the id in the current URL
// we start by determining that id which is at window.location.hash
// we can write a simple template literal here
// if the result.id is the same as the current id, then the result of this expression should become this class name
// otherwise, an empty string
/*
return `
  <li class="preview">
    <a class="preview__link" ${
      result.id === id ?  'preview__link--active' : ''
    }
*/
// in the controller we want to:
// 0) Update results view to mark selected search result
// resultsView.update(model.getSearchResultsPage());
// we could use .render instead of .update with much of the same functionality, except that the images would flicker again following the clicking of an element as they had all been re-rendered

// when the page is reloaded, no recipes appear in the sidebar
// our application is trying to update that view
// if the page loads with an id, the recipe will load too, even without a search preceding it
// in view, the update(data) method has a check that needs removing so the update isn't being called with an empty array rendering an error
// directly below update(data) we'll remove:
/*
  if(!data || (Array.isArray(data) && data.length === 0))
    return this.renderError();
*/


// Implementing Bookmarks - Part 1

// we'll be adding a handler to the recipe so the user can bookmark the recipe
// that will render or update the recipe via the bookmark button
// to create this, we'll need to implement a lot of stuff

// a small bug to fix:
// page back and forward buttons don't change their numbers after a new recipe search has been returned
// in model, when search results are loaded (loadSearchResults), the state is set to 1
// when we move to another page, the variable gets updated but the state is never reset to 1
// to fix this in model, just before catch (err):
// state.search.page = 1;

// with that bug fixed, we'll add a new function in model that we'll use from the controller
// this will receive a recipe and set it as a bookmark
// at the bottom of model.js:
// export const addBookmark = function()
// we don't yet have an array for recipe bookmarks in model
// adding a bookmark means pushing a recipe into this array
/*
},
bookmarks: [],
*/
// now push the recipe object in the array:
/*
export const addBookmark = function(recipe){
  //  Add bookmark
  state.bookmarks.push(recipe);
}
*/
// mark current recipe as bookmark
// this then allows us to display this current recipe as bookmarked in the recipe view
// setting a new property on this recipe object
/*
export const addBookmark = function(recipe){
  //  Add bookmark
  state.bookmarks.push(recipe);

  // Mark current recipe as bookmark
  if(recipe.id === state.recipe.id) state.recipe.bookmarked = true;
};
*/

// let's create a controller for adding a new bookmark
// above const init = function()
/*
const controlAddBookmark = function() {
  model.addBookmark(model.state.recipe);
}
*/
// we need a way of calling this controller function
// it should happen when we click on the bookmark button
// the icon for it is wrong
// in recipe view:
// <use href="${icons}#icon-bookmark-fill">
// should be:
// <use href="${icons}#icon-bookmark">

// the parent element is a button whose class="btn--round"
// let's add another class to it, "btn--bookmark"
// now we want to listen for clicks on this element
// however, to keep this view simple, we won't select this element directly
// instead, we'll again do event delegations
// let's add another function above _generateMarkup():
/*
addHandlerAddBookmark(handler) {

}
*/
// this will receive a handler function
// in this case, the controller created a moment ago
/*
addHandlerAddBookmark(handler) {
  this._parentElement.addEventListener('click', function(e) {})
}
*/
// this is necessary because the button with this button bookmark class we're trying to select doesn't exist at the time the application and page are loaded
// and it's impossible to add an event listener to an element that doesn't exist
// this is another great use case for event delegation
// we'll listen for the event on a parent element then try to figure out if the click actually happened on the element we're looking for
/*
addHandlerAddBookmark(handler) {
  this._parentElement.addEventListener('click', function(e) {
    const btn = e.target.closest('.btn--bookmark');
  })
}
*/
// then the same guard clause: if there is no button, return; otherwise, call the handler
/*
addHandlerAddBookmark(handler) {
  this._parentElement.addEventListener('click', function(e) {
    const btn = e.target.closest('.btn--bookmark');
    if (!btn) return;
    handler();
  });
}
*/
// now, in the controller, we have to call this method:
/*
const init = function() {
  recipeView.addHandlerRender(controlRecipes);
  recipeView.addHandlerUpdateServings(controlServings);
  recipeView.addHandlerAddBookmark(controlAddBookmark);
  recipeView.addHandlerSearch(controlSearchResults);
  paginationView.addHandlerClick(controlPagination);
}
*/
// now we want to go back to our view and say, if bookmarked is true, then render the fill bookmark icon, and if not, then nothing:
// <use href="${icons}#icon-bookmark${this._data.bookmarked ? '-fill' : '' }"></use>

// finally, to make this work, we have to update the entire recipe in the controller
// this is why we created the update method earlier
// without it, we'd have to update the entire view
// with it, we only update the the element that has changed, model.state.recipe:
/*
const controlAddBookmark = function() {
  model.addBookmark(model.state.recipe);
  recipeView.update(model.state.recipe);
};
*/

// currently in the app, if we create more than one bookmark, the bookmarks will be gone and bookmarked will no longer be set to true
// as we load each new recipe, it's happening from scratch, loaded from the API
// we're not loading the recipe from the bookmarks
// we will now use the data we store in the bookmarks array and the state to mark any recipe we set as bookmarked, if it's already in the bookmarks array
// in the model, where we have our recipe loading function, we get all this data and store it in the state
// we can now check if there's already a recipe with the same ID in the bookmarks state
// if there is, we'll set the current recipe we just loaded from the API as bookmarked true
// let's use the some method for arrays which returns true or false, great for doing an if check like this
// in this case, some means any
// this method will loop over an array and then return true if any of them has true for the condition we specify here
// if there's any bookmark which has bookmark.id equal to the id we just received, then we want the current recipe -- which is state.recipe -- to be bookmarked, so bookmark equal to true
// and otherwise, false
/*
if (state.bookmarks.some(bookmark => bookmark.id === id))
  state.recipe.bookmarked = true;
else state.recipe.bookmarked = false;
*/

// when we click on the bookmark button in the app a second time, we want to remove it from the bookmarks
// we need another method or function in our model that will remove a bookmark, delete the ID of that recipe from the bookmarks array
// this is a common pattern in programming: adding something, we get the entire set of data; deleting something, we only get the ID
// export const deleteBookmark = function(id) {}
// we want to delete the recipe with that particular ID from the bookmarks array
// we use the splice method, for which we'll need the index where the element is located in the array, and then how many items we want to delete:
/*
export const deleteBookmark = function(id) {

  state.bookmarks.splice(index, 1);
}
*/
// we can calculate the index by using our old friend the find index method
// we're looking for the element whose ID is equal to the ID that's been passed in
// there will be one bookmark for which that condition is true
/*
export const deleteBookmark = function(id) {
  const index = state.bookmarks.findIndex(el => el.id === id);
  state.bookmarks.splice(index, 1);
}
*/
// for the element for which this condition is true, its index will be returned
// we'll then take that index and delete (splice) it from the array
// finally, let's mark the current recipe as not a bookmark anymore
/*
// Mark current recipe as NOT bookmarked
if (recipe.id === state.recipe.id) state.recipe.bookmarked = false;
*/
// now we need to use this function, as always, only in the controller
// the controlAddBookmark function will be executed whenever we click on the bookmark button
// we now need to control what exactly should happen in that case
// when do we want to add a bookmark?
// only when the recipe is not yet bookmarked
// if recipe bookmarked is false, then bookmark it
// if true, delete the bookmark
/*
const controlAddBookmark = function() {
  if (!model.state.recipe.bookmarked) model.addBookmark(model.state.recipe);
  if (model.state.recipe.bookmarked) model.deleteBookmark(model.state.recipe.id);
}
*/
// bug that needs correcting -- should be id instead of recipe.id
/*
// Mark current recipe as NOT bookmarked
if (id === state.recipe.id) state.recipe.bookmarked = false;
*/
// code now mistakenly deleting new bookmark
// correction requires adding else:
/*
const controlAddBookmark = function() {
  if (!model.state.recipe.bookmarked) model.addBookmark(model.state.recipe);
  else model.deleteBookmark(model.state.recipe.id);
}
*/


// implement bookmarks 2

// we will finish implementing the bookmarking functionality
// the only thing still missing is, when we bookmark a recipe, we want that recipe to display in the bookmarks panel

// to create the bookmarks view code, we can copy all the markup code we have in the results view
// rename class and export BookmarksView
// we also need to change the parent element, which in this case will be the unordered list called bookmarks_list
// the error message should be changed to indicate there aren't any bookmarks yet:
/*
class BookmarksView extends View {
    _parentEl = document.querySelector('.bookmarks_list');
    _errorMessage = 'No bookmarks yet. Find a nice recipe and bookmark it ;)';
    _message = '';
*/
// let's now include this in the controller, below import paginationView:
// import bookmarksView from './view/bookmarksView.js';
// whenever a new bookmark is added, we want to render the bookmarks view with all the bookmarks in the bookmarks array
// we have this render method and know we can call it on all views
// we add this under const controlAddBookmark
/*
// 3) Render bookmarks
bookmarksView.render(model.state.bookmarks)
*/
// due to a bug -- inability to select a just-bookmarked recipe -- each time we display a recipe, we should update the upper-right bookmarks panel so we can select or highlight the current recipe
// let's do that in the controlRecipes function, under resultsView.update:
// bookmarksView.update(model.state.bookmarks);

// we need to fix the fact that resultsView and bookmarksView generate the same markup
// we will implement a view that is kind of a parent to these two called previewView after the class name "preview"
// it can then contain all of the methods
// in the generate markup of previewView, we can the use resultsView and bookmarksView
// it won't have an error message, nor is the parent element important -- we can set it to an empty string:
/*
class PreviewView extends View {
    _parentEl = '';

*/
// remove this markup as we don't need any of it:
/*     _generateMarkup(result) {
        return this._data.map().join('');
    }
*/
// the preview view will only generate the markup for one of these preview elements
// in bookmarks view, we now get rid of this method:
/*
_generateMarkupPreview(result) {
...
  `:
}
*/
// now here comes the magic
// we'll use the previewView as a kind of child view of the bookmarksView and resultsView
// we'll import previewView below import View:
// import previewView from './previewView.js';
// as the render method on bookmarksView is called, it will set the data on the bookmarksView and then generate the markup
// when it calls the generateMarkup method in bookmarksView, it will get access to this._data, which we will then map over
// for each bookmark, we'll then want to render a preview
// however, we actually need to return a string from the generateMarkup method
// so that in the view, it can insert that markup into the DOM
// however, by having render in bookmarksView, preview.js, previewView.js will try to render some markup, so that's not going to work
// in View.js, we will add a second parameter to render called render which by default will be set to true
// render(data, render = true)
// if render is true, all stays the same
// if render is false, which we're about to set up, we will return the markup that was just generated
// why don't we simply call generate markup itself without messing with the whole render method?
// because we still need to set the data property to the data we passed in in the previewView
// then, in previewView, we can use the this kw
// in previewView, we need to replace result with this._data
// and in bookmarksView we want to render it and set the render parameter to false
/*
    _generateMarkup(result) {
        return this._data.map(bookmark => previewView.reader(bookmark, false)).join('');
*/
// in View, this code will be triggered by the false render parameter:
// if (!render) return markup;

// then, all the _generateMarkup() code in bookmarksView will become a string
// in the end, we'll end up with an array of strings
// because off map, we then join all off those strings together and end up with a big string with all the markup we want to render

// we need to copy the code from bookmarksView and put it in resultsView:
/*
    _generateMarkup(result) {
        return this._data.map(bookmark => previewView.reader(bookmark, false)).join('');
    }
*/
// change bookmark to result in new code
/*
    _generateMarkup(result) {
        return this._data.map(result => previewView.reader(result, false)).join('');
    }
*/
// import previewView from bookmarksView into resultsView, below View:
// import previewView from './previewView.js';

// now these two views, resultsView and bookmarksView, are essentially the same thing
// the only difference is that they have different parent elements and different error messages
// their main functionality, the way they generate the markup, is essentially the same for both
// in order to encapsulate that, we created another chid class in previeView

// to finish the bookmarks, we want them to persist between page loads
// right now, when a page is reloaded, any bookmark that was set up disappears entirely
// in the next section, we'll be entering our bookmarks data in local storage
// then, as we load the page, we'll be getting that data back
// to finish the bookmarks, we want them to persist between page loads
// right now, when a page is reloaded, any bookmark that was set up disappears entirely
// in the next lecture, we'll be entering our bookmarks data in local storage
// then, as we load the page, we'll be getting that data back

// Storing Bookmarks with Local Storage

// in this lecture, we'll make the bookmarks data persist across page loads
// for that we're going to use local storage
// when should bookmarks be stored?
// whenever a user bookmarks or unbookmarks a recipe
// in either case, the current bookmarks array needs to be store locally

// in model, let's add a function which we can then call on these two functions
// we don't need to export this one as we simply call it in the other two functions
// we call it persistBookmarks
// we give the item the name 'bookmarks'
// we need to set a string calling it JSON.stringify
// the object we want to convert to a string is state.bookmarks
/*
const persistBookmarks = function() {
  localStorage.setItem('bookmarks', JSON.stringify(state.bookmarks));
}
*/

// now we call this function in these two places:
// persistBookmarks();

// with bookmarks data in local storage, that doesn't mean it will magically show up in the application -- we haven't written any of that code yet
// when the page gets loaded, we want to run a method that renders the bookmarks
// the first step is getting the bookmarks out of local storage and into our code
// we'll write an initialization function in model:
/*
const init = function() {
  localStorage.getItem('bookmarks')
}
*/

// then we need to store that somewhere
// we don't want to store it directly in our state because this data may not be defined -- we may have nothing in storage
// so only if there is storage do we want state.bookmarks to be JSON.parse to conver the string back to an object
/*
const init = function() {
  const storage = localStorage.getItem('bookmarks');
  if (storage) state.bookmarks = JSON.parse(storage);
};
*/

// to remove a bug that is happening here, we need to add this code to bookmarksView after class BookmarkView extends View:
/*
addHandlerRender(handler) {
  window.addEventListener('load', handler);
}
*/

// at the bottom of controller, let's create the handler function:
/*
const controlBookmarks = function() {
  bookmarksView.render(model.state.bookmarks)
}
*/

// now we add this at the top of const init:
// bookmarksView.addHandlerRender(controlBookmarks);

// finally, in model, let's add a quick function for debugging
// clearBookmarks, which, during development, will do just that:
/*
const clearBookmarks = function() {
  localStorage.clear('bookmarks');
};
clearBookmarks();
*/

// to run clearBookmarks successfully, init() needs to be commented out first


// Project Planning III

// let's discuss our next step in implementing this project
// at this point, we've implemented all the features from steps one through seven
// only steps eight, nine, and 10 are left to complete
// they are all about the user being able to upload their own recipes
// whenever the user clicks the ad recipe button that's in the menu bar, we want to display a recipe editor
// like a model window containing a form which will pop up
// on that form we'll have to bind an event handler
// when the use submits that form to create a new recipe, we want to asynchronously upload it to the API
// we also want to render that recipe and add it to the user's bookmarks
// finally, all this will be set up so that only the user that uploaded a recipe will be able to see it -- that recipe will belong to that user

// Uploading a New Recipe - Part 1

// let's start with feature that uploads a new recipe and the ability to open the model window which contains the form for adding the new recipe
// in the demo version, we click add recipe which opens the form
// then we click the x or outside the form to close that window

// copy and paste code from paginationView.js into addRecipeView.js to edit
// edit code:
/*
import View from './View.js';
import icons from 'url:../../img/icons.svg';

class AddRecipeView extends View {
    _parentElement = document.querySelector('.pagination');

    _generateMarkup() {}
}
export default new AddRecipeView();
*/

// this view will be different from the other views because we already have the HTML for it in index.html
// the form we want to display is already in index.html
// so showing the window and the overlay will be as simple as removing the hidden class from both of these elements
// the main element in which we're interested is the upload element
// let's make it the parent element of AddRecipeView:
/*
class AddRecipeView extends View {
    _parentElement = document.querySelector('.upload');

    _generateMarkup() {}
}
*/
const recipeContainer = document.querySelector('.recipe');

const timeout = function (s) {
  return new Promise(function (_, reject) {
    setTimeout(function () {
      reject(new Error(`Request took too long! Timeout after ${s} second`));
    }, s * 1000);
  });
};

// NEW API URL (instead of the one shown in the video)
// https://forkify-api.jonas.io

///////////////////////////////////////

// Forkify App

// Project Overview and Planning

// this application is all about searching for recipes and displaying them in the user interface
// enter "pizza" into search field and left sidebar appears with results
// when there are more than ten results, they get divided up into multiple pages with pagination functionality allowing you to move from page to page
// clicking on recipe in sidebar, it displays in center right of page
// cooking time, number of servings, ingredients list, the link to the recipe source page are all displayed
// number of servings desired can be increased and decreased which then revised the quantities in the ingredients list
// we can also bookmark recipes -- click on the bookmark icon and now the recipe appears in the bookmarks panel dropping down from the top nav bar
// clicking on the bookmark icon after the bookmarked recipe is displayed removes it from the bookmarks list
// if there are no bookmarks, clicking on the nav bar bookmark icon will display an alert message of that fact
// we can also add recipes
// click on add recipes button in top nav bar
// pops open a recipe window with fields for recipe data
// additionally, all recipes a user uploads themselves will only be visible to them
// such recipes will have an icon attached to them indicating the user themself created it
// also, when you search a term in the app that is related to the recipe you created, it should return that recipe at the top of the results list
// this is because each recipe is associated with a particular fixed developer API key
// we will understand that by the end of the section

// User Stories
// a description of the app's functionality from a user's perspective
// writing these, we have to put ourselves in the shoes of our users
// all the user storie put together will provide a clear picture of how the whole application is going to work
// based on these stories, we'll be able to implement our app's features
// let's say that we are now the project manager for Forkify and don't yet have the final version of the project
// the first user story could be:
// I want to search for recipes so I can find new ideas for meals
// user story format: as a (type of user), I want to (action) so that (benefit)
// second user story:
// I want to be able to update the number of servings so that I can cook a meal for a different number of people
// third user story:
// I want to be able to bookmarks recipes so that I can review them later
// fourth user story:
// I want to be able to create my own recipes so I have the all organized in the same app
// fifth user story:
// I want to be able to see my bookmarks and own recipes when I come back to the app so I can safely close the app after cooking
// we can now use these user stories to come up with the features that we'll need in the application
// first user story features:
// user wants to search for recipes:
// app should have search functionality -- an input field which will send requests to an API with the searched keywords
// app should display the results with pagination, to make it more user-friendly
// app needs to display the selected recipe with relevant data such as cooking time, servings, and ingredients
// second user story feature:
// app needs functionality that will update the ingredient quantities according to changes made by the user to the number of servings
// third user story feature:
// app needs bookmarking functionality that displays a list of all bookmarked recipes
// fourth user story features:
// app should allow the user to upload their own recipes
// app should automatically bookmark these user recipes
// app should only allow a user to see their own recipes, not those of other users
// this feature could ber implemented in a complex fashion, but we will keep it very simple by associating a user's recipes to an API key
// fifth user story features
// app should be able to store bookmark data in local storage
// app should, whenever the page loads, display all the saved bookmarks in local storage for reading
// we take the above list of unstructured features and put it into a nicely structured flowchart
// this will allow us to plan how the application will work exactly
// to start simply, we will only flowchart the first three features
// as always, we will focus on events
// the first event should be the user searching for a recipe
// when a user searches for a certain recipe, we need to asynchronously load the search results from our API and, once the results are in, we render them in our application
// however, we won't render all the search results as that would be overwhelming
// instead, we will render pagination buttons in order to hide at least part of the search results across other pages
// when a user clicks one of the pagination buttons, it will then render the search results of that page
// it will also render new pagination buttons: if we're on Page 2, the backward button will link to Page 1 search results and the forward button will link to Page 3 results
// finally, we need the logic to display the recipe
// when a user selects a recipe, we need to asynchronously load all the recipe data from the API
// once the data has arrived, we render the recipe to the user interface
// we will do the same whenever the page loads with a recipe ID in the URL
// in both cases, we will load the recipe
// these are the core, most important features of the application:
// searching for recipes, rendering those search results, and rendering the individual recipe selected
// these will take us half the next section to implement
// we will start, however, with only the third feature, the recipe display
// this will allow us to implement some functionality and also play around with the applications a little bit without thinking about the architecture and its rigid structure


// Forkify App: Building a Recipe from API

// structure of project files:
// index.html on its own
// all the rest of the files -- four assets -- are in the src folder
// in the src folder are images, JS, and Sass
// for JS, we have controller.js
// Sass is a better way of writing CSS
// has some nice additional features which make writing CSS for a large scale application a lot easier
// browsers don't understand Sass, so it has to be converted to CSS
// Parcel is going to do that for us
// the rest of the files are images and flowcharts and a small architecture diagram
// open up a new terminal
// we initialize a new project by writing npm init
// this command will create a package .json file
// this project should simply be called Forkify version 1.0.0
// description: Recipe application
// test command, git repository, keywords don't matter
// entry point: index.html
// if you're using Parcel v2, remove entry point line entirely
// author: your name
// set up Parcel in npm scripts with index.html as our entry point:
// scripts: start: "parcel index.html"
// also add our build script, the command we're going to run at the end when we're already building the application:
// scripts: build: "parcel build index.html"
// in some projects, we don't have an html file, in which case the entry point can be a JS file
// it can also be in a different folder -- we can specify all that in the Parcel command
// to run Parcel, we need to install it
// previously, we installed Parcel by writing npm install Parcel as a dev dependency like this:
// $ npm i parcel -D
// this would install the latest version of Parcel available on npm
// however, Parcel 2 is almost ready, so we want to use the beta version of it now so that the full version of Parcel 2 may be used in the future
// if Parcel 2 was already out, we would write:
// $ npm i parcel@2
// as it's just a beta version, we write @next and add it as a dev dependency:
// $ npm i parcel@next -D
// should show up in package.json as:
// devDependencies: parcel: ^2.0.0-beta.x
// wheter beta or not, for this section, Parcel needs to be 2-something
// we start Parcel by running our npm script, npm run start
// the start script in npm is a special one for which you do not need the word run:
// $ npm start
// will call our start script in package.json:
// scripts: start: parcel index.html
// start script is installing Sass, for which we get an error
// we quit the installation with control C
// then:
// $ npm install
// and this will install Sass for us
// if there is still an error with Sass here, try installing Sass using the exact same version number
// $ npm install Sass 1.26.10
// if you're still running into problems with Sass or Parcel, take a look at the FAQ in the GitHub repo
// having run npm start, we now have a modules folder containing many modules
// we also have a distribution folder
// everything is in one folder:
// our index.html, the compiled version of our controller script
// we have an actual CSS files and we can see all our images
// if we take a look at our index.html:
// it has replaced the controller.js in the source
// there is also the SCSS file
// Parcel knows it needs to compile the Sass file to CSS, so it included that file in the distribution folder and replaced the link to the actual final CSS file
// the same is true of all the images:
// Parcel copied all the images to the distribution folder and gave them a new name and replaced their source in the html
// everything we will develop will be in the source folder and only what we then see in the browser will be coming from the distribution folder
// this is the logic of having a module bundler: it takes our raw source code and compiles it into a nice package in a folder ready to ship to browsers
// (if you're using Parcel v2 (NOT beta version), please defer with type="module")

// we can think about our controller and think about making our first API call
// we can open our page by clicking the link in the console
// when we open our developer tools, we have nothing there as we don't yet have any code
// let us log something to the console to see that our Parcel setup is working

// console.log('TEST');

// in the console, we can see that it already built a new version and that TEST appears
// with everything working, let us now make our first API call
// for this project, Jonas developed his own API so that it wouldn't be dependent on any third party services:
// https://forkify-api.jonas.io
// any good API will have documentation; the above is the documentation for the Forkify API version 2
// search terms in this API are limited to those on the list, but should be enough to test the applications
// you can onlh make 100 API requests per hour in order not to overload Jonas's servers
// the API key is what we will need to upload our own recipes
// main URLs or routes of this API:
// to start, we'll focus on the simple one to get one single recipe
// the path of this part of the API is this:
// https://forkify-api.jonas.io/api/v2/recipes/:id
// if we click on the example of a single recipe API in the documentation, we see the keys and corresponding values for it
// https://forkify-api.jonas.io/api/v2/recipes/5ed6604591c37cdc054bc886
// for now, this is the URL we will use in our code to get exactly this recipe into our application
// as always, to make an Ajax request to an API, we use the fetch function
// fetch('https://forkify-api.jonas.io/api/v2/recipes/5ed6604591c37cdc054bc886');
// let's create some function around this, an async function so we can use async await
// let's call it showRecipe
// as always we use a try catch
// and if there is an error, we want to alert that error -- very simple error handling for now
// and now let's await this and store the result in the the res variable, which stand for response
// keep in mind that using the fetch function here will return a promise
// and, since we are in an async function, we can await that promise
// meaning, we will stop the code execution here, which isn't a problem as an async functions only run in the background anyway
// we are not blocking our main thread of execution here
// once we have that result, we then need to convert it to json
// we'll create a data variable and then await the response json
// the json method is available on all the response objects, and a response object is exactly what the fetch function here returns
// we can then call json on that response, which returns another promise which we have to await again
// in the end, we get our data stored to that variable
// call the function and console log the response and the data
// const showRecipe = aysnc function() {
//  try {
//      const res = await fetch('https://forkify-api.jonas.io/api/v2/recipes/5ed6604591c37cdc054bc886');
//         const data = await res.json();
//         console.log(res, data);
//       } catch (err) {
//          alert (err)
//          }
// };
// showRecipe();
// we already have a result:
// first is the response, this returns a response object
// but then we get the status, which is success, and the data itself
// inside of the data, we get the recipe: cooking time, the ID, the ingredients, the publisher, servings, and so forth
// we started by assuming we will have success with our call
// let's try a call with a wrong ID, one that doesn't exist on the server
// in console, we get "bad request"
// in the response, we see ok is set to false
// this is what we're going to use:
// when ok is set to false, it means that there was some kind of error in the fetch
// we can use that to create our own errors
// more from the response: is says "fail"
// also a message of invalid_id and then the ID that we provided
// the API returns a nice error message -- let's use that
// "bad request" is not a very informative error message; it's way better to use the one the API has returned to us
// that is at .message of this object
// we can say if res.ok is false -- if the response is not okay -- then we want to throw a new error
// then we can use the .message property already coming from the data, from the response of the server
// the ok property is stored in the response itself
// let's also provide the status code which is at res.status
// we already get an error alert window because of the catch error that gets thrown in the try block
// let's format the data a bit more nicely
// we want to create a new object based on this object that has better variable names
// we have, for example, these underscores which are very unusual in JS
// let's create a new recipe variable which should be data
// since we have let recipe = data.data.recipe, that is, recipe on both sides, we can use destructuring:
// let {recipe} = data.data
// we used let for the recipe variable so we can create a new recipe object based on it

// 1) Loading recipe
// const showRecipe = aysnc function() {
//  try {
//      const res = await fetch('https://forkify-api.jonas.io/api/v2/recipes/5ed6604591c37cdc054bc886');
//         const data = await res.json();
// 
//         if(!res.ok) throw new Error(`${data.message} (${res.status})`)
// 
//         console.log(res, data);
//         let {recipe} = data.data;
//         recipe = {
//          id: recipe.id,
//          title: recipe.title,
//          publisher: recipe.publisher,
//          sourceUrl: recipe.source_url,
//          image: recipe.image_url,
//          servings: recipe.servings,
//          cookingTime: recipe.cooking_time,
//          ingredients: recipe.ingredients,
//          }
// 
// 2) Rendering recipe
/* const markup = `
            <figure class="recipe__fig">
          <img src="${recipe.image}" alt="${recipe.title}" class="recipe__img" />
          <h1 class="recipe__title">
            <span>${recipe.title}</span>
          </h1>
        </figure>

        <div class="recipe__details">
          <div class="recipe__info">
            <svg class="recipe__info-icon">
              <use href="src/img/icons.svg#icon-clock"></use>
            </svg>
            <span class="recipe__info-data recipe__info-data--minutes">${recipe.cookingTime}</span>
            <span class="recipe__info-text">minutes</span>
          </div>
          <div class="recipe__info">
            <svg class="recipe__info-icon">
              <use href="src/img/icons.svg#icon-users"></use>
            </svg>
            <span class="recipe__info-data recipe__info-data--people">${recipe.servings}</span>
            <span class="recipe__info-text">servings</span>

            <div class="recipe__info-buttons">
              <button class="btn--tiny btn--increase-servings">
                <svg>
                  <use href="src/img/icons.svg#icon-minus-circle"></use>
                </svg>
              </button>
              <button class="btn--tiny btn--increase-servings">
                <svg>
                  <use href="src/img/icons.svg#icon-plus-circle"></use>
                </svg>
              </button>
            </div>
          </div>

          <div class="recipe__user-generated">
            <svg>
              <use href="src/img/icons.svg#icon-user"></use>
            </svg>
          </div>
          <button class="btn--round">
            <svg class="">
              <use href="src/img/icons.svg#icon-bookmark-fill"></use>
            </svg>
          </button>
        </div>

        <div class="recipe__ingredients">
          <h2 class="heading--2">Recipe ingredients</h2>
          <ul class="recipe__ingredient-list">
            <li class="recipe__ingredient">
              <svg class="recipe__icon">
                <use href="src/img/icons.svg#icon-check"></use>
              </svg>
              <div class="recipe__quantity">1000</div>
              <div class="recipe__description">
                <span class="recipe__unit">g</span>
                pasta
              </div>
            </li>

            <li class="recipe__ingredient">
              <svg class="recipe__icon">
                <use href="src/img/icons.svg#icon-check"></use>
              </svg>
              <div class="recipe__quantity">0.5</div>
              <div class="recipe__description">
                <span class="recipe__unit">cup</span>
                ricotta cheese
              </div>
            </li>
          </ul>
        </div>

        <div class="recipe__directions">
          <h2 class="heading--2">How to cook it</h2>
          <p class="recipe__directions-text">
            This recipe was carefully designed and tested by
            <span class="recipe__publisher">${recipe.publisher}</span>. Please check out
            directions at their website.
          </p>
          <a
            class="btn--small recipe__btn"
            href="${recipe.sourceUrl}"
            target="_blank"
          >
            <span>Directions</span>
            <svg class="search__icon">
              <use href="src/img/icons.svg#icon-arrow-right"></use>
            </svg>
          </a>
        </div>
     `;
     recipeContainer.innerHTML = '';
     recipeContainer.insertAdjacentHTML('afterbegin', markup);
*/ 
//       } catch (err) {
//          alert (err)
//          }
// };
// showRecipe();

// in the console, we see our recipe, just received from the server, nicely formatted
// the path:
// https://forkify-api.jonas.io/api/v2/recipes/
// will take us to all the recipes there are for a certain search query
// https://forkify-api.jonas.io/api/v2/recipes/?search=pizza
// above route is for all pizza recipes
// the query is set to pizza after the question mark
// this is a very common format for sending variables over your URLs
// search is like a variable and pizza is the value


// Rendering the Recipe

// after loading the recipe data from our API, let's now ender it in our application
// we'll go to our HTML file to get the template for that
// we want the recipe class which is the whole gray container that will contain the rendered recipe
// Empty container has shows this message:
// Start by searching for a recipe or an ingredient. Have fun!
// there's also code for a loading spinner, for an error, and for the recipe itself
// loading the recipe was step one and now rendering it will be step two
// for now, we are doing this like a really big function
// once we start thinking about the architecture, we will then break up the code into functions and modules and classes
// for now, as always, we will start by creating a big template literal so we can replace all the data in it as we need
// we switch in the data we need:
// replace string with recipe.image, whose property is a URL pointing to the location of the image on the Forkify API server
// the recipe title we will use in place of the text string and as an alt text of the image
// then we have the clock icon, so the 45 is the cooking time -- we replace it with ${recipe.cookingTime}
// further down we have servings; the static 4 will be replaced with data coming from the recipe object, recipe.servings
// right now we have two list elements for the static ingredients example, one element for each ingredient, but we'll tackle that later
// we change recipe publisher to recipe.publisher
// with the source URL, we have the URL of the recipe itself, where it comes from -- we replace that with recipe.sourceUrl
// before we can see the result, we need to insert this HTML into our DOM
// for that, we can use the insert adjacent HTML method which we need to apply to the parent element
// that's already selected in the uppermost part of the code, the element with the class of recipe
// it's the div element called recipe container where we want to attach the HTML markup
// so recipeContainer.insertAdjacentHTML('afterbegin', markup);
// as a first child and then the markup variable we just created
// this should now render the recipe in the user interface except for the ingredients which, for now, will still be the old ones
// the recipe is displaying nicely already
// although there is still the message from the no recipes saved start of the program
// and all of the icons are missing
// we'll start with removing the message
// before we insert any new markup, we need to get rid of the markup that is already there
// let's simply use recipeContainer.innerHTML and set it to nothing:
// recipeContainer.innerHTML = '';
// now the previous markup is gone
// let's now worry about the ingredients
// we'll need to loop over the ingredients array
// for each, we should create a markup
// we take recipe.ingredients and then loop over that using an array method
// in the end, the expression we need here has to return a string of HTML
// our array method need to return something, therefore, and that means foreach is not the way to go
// instead, we will use map which returns a new array of the same length which, in the end, we'll be able to join
// ${recipe.ingredients.map()}
// now we can loop over the array by specifying a callback function
// each element is going to be called ingredient
// then we can replace a string
/* 
${recipe.ingredients.map(ing => {
    return `
        <li class="recipe__ingredient">
              <svg class="recipe__icon">
                <use href="src/img/icons.svg#icon-check"></use>
              </svg>
              <div class="recipe__quantity">${ing.quantity}</div>
              <div class="recipe__description">
                <span class="recipe__unit">${ing.unit}</span>
                ${ing.description}}
              </div>
            </li>
    `;
    }).join('')}
*/ 
// let's think about the data here
// each array element is an object which has quantity, unit, and description
// we can say ing.quantity, ing.unit, and finally, instead of pasta, ing.description
// now we have an array in which each element wil contain this markup corresponding to an ingredient
// all we need to do now is to transform that array of strings into one big string
// we can take the result of this map which is that array and call join on it:
//    }).join('')}
// when we save this, then our eight ingredients render in HTML
// switching out the API URL in the fetch renders the other recipe
// the one thing still missing is the icons
// why is that?
// the page displayed in the browser is the HTML from the dist folder
// all the images and assets have been coming from that folder, including icons
// icons have been coming from the icon.svg file
// now, however, the icons are coming from the icons.96fe577f.svg file -- icon search, for example
// however, in our template literal, we are still writing the old path to the icons: src/img/icons.svg#icon-clock, for example
// right now, JS won't be able to find this
// in the dist folder there is no source/image folder in which there is icons.svg as that only exists in our source folder, where we are developing the application
// when we are shipping the application already, we using the data from the dist folder instead
// we need, therefore, a way to tell our JS that the icons file is no longer the former one but the latter
// we can do that with Parcel by importing the icons file
// we go to the top of our file, where like to keep all the imports
// in Parcel, we can import all kinds of assets besides JS files, including images
// if you are running Parcel 1:
// let's import what we'll call icons, but the name can be anything we want
// we need to find a path to the original icons file from where we are in controller.js
// exactly the way we browse the file tree in the terminal:
// we need to go up to the parent folder and to the source folder, the parent of js, and from there, we can go into images and then icons.svg
// import icons from '../img/icons.svg'
// if you are running Parcel 2:
// it works almost the same way
// for any static assets that aren't programming files -- images, videos, sound files -- we need to write url: then the path to the file
// import icons from 'url:../img/icons.svg'
// when logged, icons is revealed to be nothing more than the path to the new icons file:
// http://localhost:1234/icons.96fc577f.svg
// in the path, the local host is our dist folder
// in that dist folder, the 96fc577f icons file -- is the one we need
// everywhere in the rest of our code where it says "icons," we have the old path
// we want to replace it with the new path
// we select all of them using Commmand or Control+D
// if that doesn't work, you can use Control+F to find each occurrence
// we can delete them all and replace them with the new icons variable
// when we render the HTML, we see all the icons are back
// adding a loading spinner, a very common pattern seen in applications
// we will create an external function at the top of the code that will be generic so we may reuse it
// replace old icons path with new
// we add HTML to the DOM as a child of the parent element
/* 
const renderSpinner = function(parentEl) {
    const markup = `
        <div class="spinner">
            <svg>
                <use href="${icons}#icon-loader"></use>
            </svg>
        </div>
    `;
    parentEl.innerHTML = '';
    parentEl.insertAdjacentHTML('afterbegin', markup);
}
*/
// why this is going to work:
// in the CSS, we see that the icon inside the spinner class has a rotation animation that keeps going forever
// that's the infinite attribute in the animation property
// Jonas created this rotation animation manually using key frames
// it rotates the element to 360 degrees
// before we insert the above code, we should clear the parent element
// as before, we set the inner HTML to nothing
// parentEl.innerHTML = '';
// then we render the spinner and then the parent element, in this case, the recipe container:
// renderSpinner(recipeContainer);
// for testing it in the console, the slow 3G setting will allow the spinner to appear a bit longer
// to finish this section, we will add polyfills for ES6 features to our code base
// to do that, we install some special packages called npm core-js
// we can install multiple packages at the same time by appending "regenerator-runtime":
// $ npm i core-js regenerator-runtime
// in package.json, they should show up under dependencies: core-js and regenerator-runtime
// then we import them at the top of our file below 'import icons from...'
// import 'core-js/stable';
// import 'regenerator-runtime/runtime';
// 'regenerator-runtime/runtime' is for polyfilling async/await
// core-js/stable is for polyfilling everything else
// we could cherry-pick some features and only import those, but it's simpler to polyfill everything
// when we test in the console, we see that everything is working


// Listening for Load and Hashchange Events

// let's now add some event listeners to our application and simulate that we already have some search results in place
// going by our flowchart, we already implemented the loading of a recipe and the rendering of it
// now we want to hook up two event listeners so the recipe is loaded upon either of the two events happening: the user selects recipe from the results list or the page loads with recipe ID
// clicking on a recipe, its URL contains a hash symbol #
// everything that comes after the # symbol is called the hash
// whenever that hash changes, a new recipe is going to be loaded
// that changing of the hash is an event for which we can listen
// we can listen for that hash-change event, take the hash, then from there take the ID, then load the recipe with that ID
// to start, we need a way of triggering a change of the hash
// we can do that by adding a fake link in the search results in index.html:
// <a href="#alphanumericstring1">RECIPE 1</a>
// now there is a very small link on the HTML page that, when clicked, changes the hash
// we add a second one:
// <a href="#alphanumericstring2">RECIPE 2</a>
// clicking either of these changes the hash
// we can listen for that change with an event listener at the bottom of the controller.js code
// the name of the event is 'hashchange'
// window.addEventListener('hashchange');
// the function we want to run then is showRecipe
// we will remove it from just above and only run it whenever that hash changes:
// window.addEventListener('hashchange', showRecipe);
// the next step is to get the recipe ID from the hash
// regardless of which sidebar link the user clicks, the same recipe will load as the same ID is hard coded in them
// instead, we want to show the recipes corresponding to unique IDs
// we want to get the ID dynamically from the hash
// we can do that from inside the try
// the ID is window.location, the entire URL, and from there we take the hash
// try {
//  const id = window.location.hash;
// }
// if we log the id, we see:
// #5ed6604591c37cdc854bc886
// which is the ID preceded by the hash symbol
// we want to remove that first character that is the hash symbol, starting to read from the string at the first position
// we can do that with the slice method, starting at one and going all the way to the end
//  const id = window.location.hash.slice(1);
// instead of hard-coding the ID, we use:
// const res = await fetch(
//  `https://forkify-api.herokuapp.com/api/v2/recipes/${id}`
// );
// what happens if we take the entire URL, copy it, and try to open it in another tab?
// no recipe shows up at all
// we opened the page, but this time, the hash didn't change nor did we change it
// so we also want to listen for the load event, that is, the event of the entire page loading
// we add a new addEventListener by copying the original addEventListener and replacing 'hashchange' with 'load':
// window.addEventListener('load', showRecipe);
// but this would create unnecessary duplicate code
// we can do both event listens at the same time
// imagine the difficulty if you had ten events for which you wanted to listen
// instead, we can do an array which contains the two events, 'hashchange' and 'load'
// we can loop over this array and do something using forEach
// in this array, each element is an event, ev for short
// then we add window.addEventListener and then the event and then the handler function
// in the first iteration, the ev will be hashchange and, in the second, it will be load:
// ['hashchange', 'load'].forEach(ev => window.addEventListener(ev, showRecipe));
// one more scenario:
// if we don't have any hash, we then get an error
// our spinner keeps showing that the application is loading 
// we are trying to read the ID but the location doesn't have a hash
// we have an empty string for which we are trying to find a corresponding recipe
// solution is to put a simple guard clause right after showRecipe try:
// if (!id) return;
// this is the modern way of performing this test
// the previous way would have to write if id and then wrap of the following code the if block, creating unnecessary nesting making our code harder to read


// The MVC Architecture

// we've already implemented part of the Forkify application, but at this point it has no structure
// it's now time to address this project's architecture and software architecture in general
// why do we even need an architecture when we build software?
// first, the architecture will give our project the structure in which we can then write the code
// structure means how we organize and divide the code into different modules, classes, and functions
// all these hold our code together and give it structure
// the second reason is maintainability
// when we build a project we always need to think about the future and keep in mind that the project is never really finished
// we will always need to change things about the project in the future and we will need to maintain it
// and that only works if the project is nicely structured
// plus, we might want to add new features to the project, which brings us to the third reason, expandability
// this is the ability to easily add new features in the future, which is only possible with a good structure and a good overall architecture
// the perfect architecture is one allowing for all three of these characteristics of structure, maintainability, and expandability
// in order to achieve that perfect architecture, we can create our own from scratch, as we did in the Mapty project
// however, that only works with a really small project
// when a project grows more complex, it will be very hard to achieve a good architecture for it on our own
// instead, we can opt for a well-established architectural pattern that developers have been using for years and even decades
// exmaples are: Model View Controller, Model View Presenter, Flux, and many others
// we will do that here with the Forkify project, as it's a bit more complex than the Mapty project
// these days, in modern web development, many developers use a framework like React, Angular, Vue or Svelte to take care of the architecture for them
// in those cases, developers don't have to think a lot about architectures on their own
// this is a good idea at a certain point, especially for large scale applications
// however, it's very important that you really know JS before switching to these frameworks, including how to implement an architecture by yourself
// this will make it much easier to learn React or Vue or whatever framework you choose later
// wherever it comes from and whoever develops it, there are some components that any architecture must have:
// business logic, state, an HTTP library, application logic, and presentation logic
// business logic:
// all the code that solves the actual business problem
// the code direclty related to what the business does and what it needs
// if your business is WhatsApp, your business logic will include sending messages
// if your business is a bank, its business logic will cover how to store transactions
// if your business is a budget manager, your business logic will include calculating taxes
// business logic is the logic that solves the problem the business was created to solve in the first place
// state:
// one of the most important aspects of any web application
// this is what stores all the data about the application's front end that is running in the browser
// should store any data you might fetch from an API or data a user inputs or what page a user is currently vieiwing, and so on
// this data should be the single source of truth, which should be kept in sync with the user interface
// meaning, if some data changes in the state, the user interface should reflect that
// also true the other way around, if something changes in the UI, the state should aslo change
// storing and displaying data and keeping everything in sync is one of the most difficult tasks when building web apps
// that's why there are many state management libraries like Redux or MobX
// in this project, we'll keep things very simple and use a simple object to store our entire state
// HTTP library:
// responsible for making and receiving AJAX requests
// we've been doing that using the fetch function and we'll keep doing that here
// most real world apps need some interaction with the web, so the use of a library is optional but almost always necessary
// application logic (router):
// this is code concerned only with the implementation of the application itself
// the technical aspects of the applications which are not directly related to the underlying business problem
// for example, application logic includes handling of UI events and naviation on the page
// that's why this component is often also called a router, mapping actions to the user's navigation
// presentation logic (UI layer):
// all about the visible part of the application
// presentation logic is responsible for displaying the application state on the user interface in order to keep everything in sync
// any good architecture has a way of separating all of these components instead of mixing them all together in one big file
// model view controller
// a well-established architecture or pattern containing three parts that we're going to use in this project
// the view is for the presentation logic, the part of the app interacting with the user
// the model is all about the app's data, which is why it usually contains the state and also the business logic that manipulates the state
// it also contains the HTTP library that might get data from the web, from an API or some back end
// these two should be kept closely together
// the controller contains the application logic
// it sits between the model and the view, creating a bridge between them where they would otherwise know nothing about one another
// a significant goal of the MVC pattern is to separate business logic from application logic, which makes developing the application so much easier
// as a consequence, we need something to connect these two parts, and that is the controller
// let's take a look at a typical flow of actions and data as soon as an event happens in the user interface, like a click, for example
// to start, the controller will handle that event, because handling an event is doing something in the application, which is clearly a part of application logic
// this handling might involve updating the user interface and asking the model for some data
// we can say that the controller dispatches tasks to the model and to the view -- it controls and orchestrates this entire action and, in fact, the whole application itself
// asking the model for some data might involve an AJAX request to the web, which is exactly what the model does
// when the data arrives, the controller takes that data and sends it to the view
// the view will render that data to the user interface and finish this whole cycle
// in the diagram, dotted arrows represent data flow between different components of the architecture
// the solid arrows represent actual function calls and module imports
// we can see that it's only the controller which imports and calls functions from the model and from the view, but never the other way around
// as previously mentioned, the model and view stand alone from one another completely and don't import one another
// they don't even import the controller nor do they even know that the controller exists
// they sit and wait to get some instructions (which will come from the controller)
// let's see how this MVC architecture applies to the part of the Forkify app we've already implemented
// user selects recipe and page loads with recipe ID events are associated with the controller
// loading the recipe happens in the model
// the controller calls some function that is in the model
// the model then asynchronously gets the recipe data from the API
// once that data arrives, the controller asks for it, receives it, and sends it to the view
// the view renders the recipe on the screen
// this MVC architecture flowchart is still quite abstract because it is what we will implement, now how we will implement
// an implementation diagram of our MVC architecture, only about loading and rendering a recipe, shows:
// model and controller are implemented in a module, while recipe view is a class
// when the user click on a search result, there is a control recipes function in the controller that will handle the event
// this controller will instruct the recipe view to render a loading spinner while the user interface waits for the data to arrive
// in the meantime, the controller also calls the load recipes function in the model to fetch the recipe data from the Forkfiy API
// now the model also contains a big state object that we export from the model
// this state will also contain all sorts of data, such as the current recipe, search results, bookmarks, etc.
// as the data arrives, it will be stored in this state object
// the controller then reaches into the state object, grabs the recipe data, and finally calls the render method on the recipe view with that data


// Refactoring for MVC

// we'll start by creating the necessary new files so we can split up our code between them
// inside of src and js, let's create a new file called model.js
// this will be the module within which we write our entire model
// for the view we will actually need multiple views, one for each feature
// now we're working on displaying the recipe, so this one will be called recipeView
// let's create a new folder for the view in order to not clutter our js folder
// in controller.js, we'll have one big module for all the controllers
// then one big file for all the models, for the recipe, for search, for bookmarks
// but for the views, we'll have one model for each of the different views
// one reason for this is that the views are much bigger files
// we don't want a file with 500 lines of code
// we could split up the model and the controller, but that would make this project confusing to follow
// let's start with the model
// we going to have a big state object
// inside, it will contain an object for recipes, search, and bookmarks
// starting with the recipe, there will be a function for loading it that will be called controlRecipes, which will sit between loading the recipe and rendering it using the view
// remember that the controller sits between the model and the view and acts as a kind of bridge
// in our model, let's create that state object and in it the recipe, which is also an empty object in the beginning
// then we will export this state so that we can use it in the controller
// let's also create the loadRecipe function
// we also export it so we can use it in the controller
// this function will be responsible for fetching the recipe data from our Forkify API
// this will be an async function
// grab previous code that is concerned with getting the data
// it starts with where we fetch the recipe from the API
// the code for rendering the spinner has nothing to do with the business logic so we will save it for the presentation logic where it will go into the view
// and getting the ID also isn't business logic
// it's more about the application logic, making the application work, so we'll keep it that part in place
// adjustments to getting the data code:
// we don't now which ID to fetch
// we should pass that ID into this function
// the controller will get that ID so when it calls the model and the loadRecipe funciton, the ID can pass into it from there
// recipe should now be state.recipe
// let becomes const
// log state.recipe instead of recipe
// when the state objecct is going to get updated by loadRecipe, that state is also updated in the controller which imports the state
// this will work because there is a live connection between the export and the imports
// let's now import all of that into here
// we import at the very top of controller code
// from the model we want to import everything
// we have a few named exports -- there are named and default exports, and these are named explicitly
// in our case, we can simply import everything and call model
// so here in the controller we will end up with model.state and model.loadRecipe imported from:
// import * as model from '/model.js';

// back to loading the recipe
// spinner should be outside/above:
// if (!id) return:
// renderSpinner(recipeContainer);

// let's call the actual function, model.loadRecipe and pass in the ID
// this is an async function and therefore will return a promise
// therefore, we have to await that promise before we can move to the next step in the execution of this async function
// this is the exact situation of one async funciton calling another async function
// remember, an async function will return a promise we need to handle whenever we call it
// that is, if we want to get some result out of it, or if we want to stop the execution in the function calling another async function
// 1) Loading recipe
// model.loadRecipe(id);

// add some error-handling to model as well
// try up top and all the way, catch the error and alert is as well
// remember that this loadRecipe function doesn't return anything
// therefore, we are not storing any result in a new variable
// instead, we will get access to the state.recipe that will be manipulated right here
// you can see that this loadRecipe function is clearly not a pure function
// it has the side effect of manipulating this state variable outside of it
// there are different ways of avoiding that, but they're a lot of work and it's just not worth it in this case
// we now have access to model.state.recipe
// in order to see if everything still works, let's store that recipe into the recipe variable so we can then render it using the code we already have
// so, temporarily, recipe, then we destructure it
// const { recipe } = model.state;
// when we run the Forkify app and reload, we see that it's working
// it's important to keep checking this when we are refactoring code

// now comes the recipeView
// we need to set up the view
// it will be a class called RecipeView because later we will also have a parent class called View which will contain a couple of methods that all the view should inherit
// using classes makes all of this very simple to implement
// also, we want each view to have a few private methods and properties, and classes make that really easy to implement as well
// one of the private properties we want each of these classes to have is the parentElement
// we want to set it equal to the recipe container
// it will make it really easy to render the spinner and to render success or error messages or to render the recipe itself
// next, we want to export something from this recipeView module
// we might export the entire class so then in the controller we'd have to import that class and create a new object out of that, a new RecipeView object
// however, in that situation it might be possible to create more than one view and we would never want that
// also, it would add unnecessary work to the controller, which we want to keep as simple as possible
// in order to avoid all that, we'll create the object here and then export it so no one from outside this class will have access to anything other than the object
// so all we do is to export default and then a new RecipeView
// we don't pass any data in and therefore doen't even need any constructor
// then we import here in controller.js and we can give it any name
// calling it recipeView makes the most sense
// then views and then recipeView.js:
// import * as model from './model.js';
// import recipeView from './views/recipeView.js';
// how do we pass any data into the recipeView?
// because we're not creating the new object ourselves, we can't pass any data in like with a constructor, because we've created the object in the RecipeView module already
// actually, that was on purpose, so we can create a method called render
// we want to call recipeView.render
// then all we do is pass in the data which will be model.state.recipe:
// recipeView.render(model.state.recipe);
// render is a very common name for methods
// in React, for example, it is also called render
// render is also a very descriptive name for what is going to happen
// if we did export the entire class, then here we would have to do:
// const recipeView = new recipeView(model.state.recipe);
// we would have to pass in the data via model.state.recipe whenever we created a new recipe
// this would be possible, but the nice render method is a lot more descriptive and cleaner for all the reasons previously stated
// this render method will now accept data and store it into the object
// let's add the public render method in recipeView
// this is part of the public API
// this receives data and will then set it to #data
// the recipeView render method and its two properties are something that all the views are going to have in common, and will be beautiful to work with
// now we'll do something with this data, which is to render it
// we want to take markup code from above, cut it, and paste it into our view
// because our render method will later be common to all views, we will not put the cut markup code there but just below it
// however, each view will render different HTML
// we will simply have a method that generates that HTML so the render method can then render it, #generateMarkup
// this will be a private method and since we're using Babel here, we can already us this syntax
// the code that's going to generate this markup variable can immediately be returned
// this is not going to do anything yet because what is the recipe in this case?
// it's nothing, as it's not defined at all
// where is the data in this case?
// it's in #data
// let's take a look at our controller start from the beginning
// the recipe is loaded here:
// await model.loadRecipe(id);
// that will then be stored in the state object
// then we take model.state.recipe, the data we just received in the above step, and that data is passed into the render method
// the render method then takes that data and stores it inside of this.#data
// this is so we can use that data all over the place inside of this object
// by the way, this is exactly what we have in the architecture diagram.
// inside of controlRecipes, the loadRecipe function is called, then the recipe data goes into the state
// then that data passes right through the controller and goes into the render method, which then, in turn, calls generateMarkup
// we've concluded that the recipe data is located in this.#data
// we will therefore copy it and then replace all the occurrences of recipe in the code
// we'll hit Command + D and replace all recipe. with this.#data.
// below the newly pasted-in code we have:
// recipeContainer.innerHTML = '';
// recipeContainer.insertAdjacentHTML('afterbegin', markup);
// which isn't supposed to be here because all the larger function does is to return an HTML string
// it'll be the render method that'll be responsible for putting the HTML onto the page
// so we'll move that code snippet up to the render method
// let's say that the markup is this.#generateMarkup
// we've got some errors here but we are still refactoring, so let's not mind about that
// now that we have our markup, we need to put it on the page
// we need to start by clearing the parentElement
// let's create a small method for that and get into the habit of abstracting some code
// we can say this.#parentElement.innerHMTL and set it to empty
// this method will be reusable for all the views that have a parentElement property like this one
// we can now call that method with this.#clear;
// we can now remove recipeContainer.innerHTML = '';
// and to finish, we can finally render that HTML to the page by swapping in this.#parentElement for recipeContainer:
// this.#parentElement.insertAdjacentHTML('afterbegin', markup);
// this is now a nice, small function:
// rename showRecipe controlRecipes
/*
const controlRecipes = async function() {
  try {
    const id = window.location.hash.slice(1);
    console.log(id);

    if (!id) return;
    renderSpinner(recipeContainer);

    // 1) Loading recipe
    await model.loadRecipe(id);

    // 2) Rendering recipe
    recipeView.render(model.state.recipe);
  } catch(err) {
      alert(err);
    }
};

['hashchange, 'load'].forEach(ev => window.addEventListener(ev, controlRecipes));

*/
// what we're missing is to export the renderSpinner into the view
// it has nothing to do with the controller and so it belongs in the view
// cut the renderSpinner function from the controller and paste it into recipeView
// renderSpinner is not a function but a public method
// the controller can then call this method here as it starts fetching the data
// we also now have the beauty of the parentElement already being inside of the object
// remove parentEl as input of renderSpinner function
// replace parentEl in inner and insert with this.#parentElement
// the icons variable is not defined in the recipeView module
// need to move it from the controller into recipeView
// we need to call the renderSpinner method in controlRecipes:
// remember that we no longer need to pass in parentElement
// if (!id) return;
// recipeView.renderSpinner();
// we have recipeView and then renderSpinner which we know will automatically render the spinner on the recipeView
// the same will later be the case with other views
// for example, we will have a renderSpinner on the bookmarks view
// we call these same methods on all the views and they act on whatever view for which we're calling them
// this works so nicely as an architecture because we have the parentElement and the data property in the RecipeView class in recipeView.js
// testing to see if this works reveals errors
// Parcel is letting us know about a big one, the failure to resolve the import icons url in recipeView:
// import icons from 'url:../img/icons.svg';
// it makes sense there is an error with it as it this view is now in a different folder
// we're only going on folder up, which puts us in the js folder
// we need to go into the images folder, which is one more level up, like this:
// import icons from 'url:../../img/icons.svg';
// we have a bug; in the webpage appears:
// ${(_CLASSPRIVATEFIELDGET(THIS, _DATA).TITLE)}
// results from not calling the two private methods in recipeView.js
// const markup = this.#generateMarkup();
// this.#clear();

// we should change the form of recipe quantities
// currently in decimal form: 1.5 tablespoons of X
// looks nicer if it's in standard form: 1 1/2 tablespoon
// for that, we'll use an external library which will easily do this conversion for us
// google npm fractional
// using this package, you can create new fractions based on decimal numbers and do all kinds of multiplying, dividing, even converting them to a string
// we will convert each number to a fraction and then convert them into a string
// this is how we install it via the terminal in recipeView.js:
// npm install fractional
// add to imports:
// import fractional from 'fractional';
// we see, again, that for any libraries or packages we import from npm, we don't need to specify their path
// all we have to do is write their name and then what they export:
// import (name of export) from 'name of import';
// in our case, we're exporting Fraction:
// import Fraction from 'fractional';
// because many npm packages are still using CommonJS, you'll see that the npm fractional page recommends:
// var Fraction = require('fractional').Fraction
// let's now use Fraction in recipeView.js by having it precede ing.quantity:
// <div class="recipe__quantity">${new Fraction.Fraction ing.quantity}</div>
// we use Fraction.Fraction because it is inside of Fraction where the Fraction function is located
// to make this a bit nicer, we can use destructuring right at the top of recipeView.js:
// import {Fraction} from 'fractional';
// then, as per documentation:
// <div class="recipe__quantity">${new Fraction(ing.quantity).toString}</div>
// can see that when Fraction was destructured it became the actual function
// for recipe ingredient cilantro, this error appears using Fraction:
// quantity reads "NaN NaN/NaN"
// this is because previously we had null for a value
// we need to check if the number does exist: if it does, do this; if it doesn't, put an empty string there
// <div class="recipe__quantity">${ ing.quantity ? new Fraction(ing.quantity).toString() : '' }</div>
// refactor larger function and move to bottom of code
// call it #generateMarkupIngredient
// it will then receive (ing), the ingredient
// inside the map, we can then call #generateMarkupIngredient()
// let's copy it because VS Code doesn't really understand private methods yet
// ${this.#data.ingredients.map(this.#generateMarkupIngredient).join('')}
// we've successfully refactored this part
// we're also now done refactoring the entire code we had to the model-view-controller architecture


// Helpers and Configuration Files

// many real world applications have two special modules that are completely independent of the rest of the architecture
// these are a module for project configuration
// and a module for some general helpr functions that will be useful across the entire project
// let's implement these modules in our own project

// Configuration Module
// in our JS folder we create a new file called config.js
// this file will hold all the variables that should be constants that will be reused across the project
// this configuration file (hence the name config) will allow us to easily configure our project by simply changing some of the data that is in it
// of course, we do not want to put all the variables into this file, only the ones that are responsible for defining some important data about the application itself
// for example, the API URL (currently in model.js) we will reuse in multiple places across this project, for getting search data or uploading a recipe to the server
// imagine that at some point the URL needs to be changed, as a version 3.0 may be released
// as always, we don't want to have to change that everywhere, just have a variable which contains the URL which we can then reuse
// let's cut the URL from model.js
// you might argue that we can create a variable in model.js, but then we would have all these configuration variables spread across multiple modules, so it's way easeir to have them in one central location
// we'll call the config.js one const API_URL
// we'll export it from there
// with API_URL we're using uppercase as this is a constant that will never change
// using uppercase for that kind of variable is common practice, especially in a configuration file like this
// another great candidate for being a configuration variable is going to be the API key generated from the documentation page
// for now, let's import the API URL into the model
// remember that in modle we have a named import and later we'll have more
// we could import them all at the same time as config:
// import * as config
// but this time we prefer to import them one by one with their actual name
// we do that by using curly braces and the name of the variable and then config is in the same folder:
// import { API_URL } from './config.js';
// in model.js, under loadRecipe we can now place API_URL into the fetch:
// const res = await fetch(`${API_URL}/${id}`);
// and our application should now be back to working

// Helpers Module
// a new file called helpers.js for helper functions
// this file will be a central container for functions we reuse over and over in our project
// one great candidate is a function that will get JSON and include some error handling
// this function will be very similar to what we did in the async JS section, an async function that will also do the fetching and converting to JSON all in one step
// with this, we abstract all this functionality into one nice function we can then use all over our project
// we can reuse this function for all kinds of URLs
// let's now put all of this into a try block and then catch the error
// what are we going to do with the error here?
// let's say we want to handle the error in this function, right in model.js where we will actually use the getJSON method
// so, in model.js, we will import using the exact variable name
// import { getJSON } from './helpers.js';
// let's use getJSON here:
// const data will be await getJSON and then the same URL
// there's still something missing here which is to return the data from this function
// return data;
// just as we had in the last lesson, we have one async function -- load recipe -- calling another async function, getJSON
// this data (in helpers.js), therefore, will be the resolved value of the promise that the getJSON function returns (from model.js)
// in model.js, for error handling, let's say we want not to alert but to log the error in the console
// and we want to do it in a special way so we can see which errors are our own by using emoji to make the error visible
// console.error(`${err} 💥💥💥💥`);
// remember that the error is actually occurring in the getJSON function in helpers.js and not in model.js
// this is temporary error handling we will improve dramatically in the coming lectures
// when an error occurrs in the getJSON function in helpers.js, the promise that function returns is still being fulfilled 
// it's a successful promise even if an error resulted from it being run
// to demonstrate, if you enter an invalid URL in the app, the error returned in the console will be:
// (invalid URL) 400 (Bad Request) helpers.js:5
// the log shows the actual error happening at helpers.js:11
// however, this is not where we want to handle that error
// we want to handle it in model.js
// instead of this error message:
// console.error(`${err} 💥💥💥💥`);
// which is a consequence of the first error, we'd like to get the error message inside of the model
// we do it by re-throwing the error
// we have to use throw, then take the error object we already have and and throw this new error:
// throw err;
// with this, the promise being returned from getJSON will actually reject
// when we try the invalid URL again, we get the same error message in the console we had before, but right in model.js where we want it:
// Error: Invalid _id: (invalid URL) (400) 💥💥💥💥  model.js:27
// we propagated the error down from one async function to the other by re-throwing the error in the helpers.js catch block
// this is very important to be able to do and we will come back to it in a future lesson
// to finish, let's make our getJSON asynch function in helpers.js more robust and more real world by adding a time out
// that is, setting a time beyond which the request fails
// this is important to prevent really bad internet connections keeping this fetch running forever
// we can take the starter code from the previous async JS section higher up here in controller.js
/*
const timeout = function (s) {
  return new Promise(function (_, reject) {
    setTimeout(function () {
      reject(new Error(`Request took too long! Timeout after ${s} second`));
    }, s * 1000);
  });
};
*/
// in place, this will return a new promise which will reject after a certain number of seconds
// we will have a race between this timeout promise (taking whatever number of seconds we pass into it) and the fetch function responsible for getting the data
// whichever one completes first will win the race
// to put that into code, that works by using Promise.race which takes in two promises
// the first will be the fetch url and the second will be the time out with a ceratin number of seconds
// let's test 0.5 for the seconds
// repeated error stems from not calling Promise.race, now corrected
// to test the 0.5 seconds timeout, slow the network speed, and now the request takes too long after half a second
// what happened: after half a second passed, the promise rejected with "Request took too long!" message
// re Promice.race, remember that as soon as any of these promises in the reace rejects or fulfills, that promise will become the winner
// the rejected promise will trigger the catch block
// that error will then be throw again in helpers.js
// then it will makes its into the load recipe function in model.js and be handled down here with the four explosion emojis error message
// let's set the timeout to a more realistic value, 10 seconds
// if we insert that, it will be a "magic" number or value -- one that seems to appear out of nowhere
// someone reading the code and finding the 10 will not understand what it's doing
// this is the perfect candidate for a configuration value
// if we want to change that value at a later date we can do that through the config file:
// export const TIMEOUT_SEC = 10;
// we then import that file from config.js into helpers.js
// we create a named import and use curly braces
// we can then use the timeout second constant
// anyone who is going to read this code will now see that this is one of the configuration values because
// A) it's in uppercase
// and B) because it's now a variable, and therefore no longer a static magic number


// Publisher-Subscriber Pattern
// how we can listen for and handle events in our MVC architecture by using the Publisher-Subscriber Pattern
// analyzing the code we have so far:
// ['hashchange], 'load'].forEach(ev => window.addEventListener(ev, controlRecipes));
// we're listening for the hashchange and load events in the controller which doesn't make a lot of sense
// everything related to the DOM, to the view, should be inside the view
// imagine we were handling a click event on some DOM element -- listening for that should for sure go into the view
// dealing with the hashchange and load events has more to do with DOM manipulation or the DOM itself than with the controller
// we therefore need a way of putting this logic into a recipe view
// however, the function we use to handle these events is sitting inside of this controller module
// we have a problem here: 
// we don't want this code here but in the view:
// ['hashchange], 'load'].forEach(ev => window.addEventListener(ev, controlRecipes));
// however, in the above code, we DO need the controller function controlRecipes
// but we do NOT want to put the const controlRecipes function in view.js
// recapping previous lessons, we want to handle events in the controller because otherwise we'd have application logic in the view, which we don't want
// on the other hand, we want to listen for events in the view, because otherwise we'd need DOM elements in the controller, meaning presentation logic in the controller, which would be wrong for our MVC implementation
// event listeners should be attached to DOM elements in the view, but evens should be handled by controller functions in the controller module
// looking at the architecture diagram, we have the controlRecipes function in the controller and we have a special method in the view, the addHandlerRender
// we might think it's very easy to connect these two functions
// why not simply call the controlRecipes functions right from the view whenever an event occurs?
// that isn't possible because of the way we set up the architecture
// the view doesn't know anything about the controller
// it doesn't import the controller, so we can't call any of the functions that are in the controller from the view
// it only works the other way around and therefore it's more complex than this

// fortunately there is a good solution: the Publisher-Subscriber Design pattern
// design patterns in programming are standard solutions to certain kinds of problems
// in the P-S pattern, we have a publisher --  which is some code -- that knows when to react
// in this case, that's going to be the addHandlerRender function because it will contain the addEventListener method
// therefore, it will know when to react to the event
// on the other hand, we have a subscriber, which is code that wants to react
// this code should be executed when the event happens
// in this case, the controlRecipes function we already have in our controller
// remember, the publisher doesn't yet know the subscriber exists because the subscriber is in the controller that the view can't access
// finally, the solution to the problem:
// we can now subscribe to the publisher by passing in the subscriber function as an argument
// in practice, that means as soon as the program loads, the init function is called, which in turn immediately calls the addHandlerRender function from the view
// this is possible because the controller does import both the view and the model
// as we call addHandlerRender, we pass in controlRecipes as an argument -- we susbcribe controlRecipes to addHandlerRender
// at this point, the two functions are finally connected
// now addHandlerRender listens for events using the addEventListener method as always
// as soon as the event happens, controlRecipes function willbe called as the callback funciton of addEventListener
// in other words, as soon as the publisher publishes an event, the subscriber will get called
// this allows us to keep the handler in the controller and the listener in the view, everything nicely separated
// let's implement all of this
// cut this code from controller and create a new method with it in recipeView.js:
// ['hashchange', 'load'].forEach(ev => window.addEventListener(ev, controlRecipes));
// since we don't know about controlRecipes, swap out handler for it
// and that's it for the function
// this isn't a private method because it needs to be part of the public API of this object so we can call it in the controller
// let's create an init function at the bottom of the code first then call it:
/* 
const init = function() {
  recipeView.addHandlerRender(controlRecipes);
};
init();
*/


// Implementing Error and Success Messages

// let's now implement real world error handling in our application
// instead of always logging errors to the console
// the error we'll work with is using a false ID that can't be found on the server
// currently, we get our error message, invalid ID, the ID itself, plus the status code in the console
// the real world way of handling an error is to display a message in the user interface so the user can know what's going on
// error handling will mean displaying an error message in the view
// up until now we have been handling the error in the model
// handling has meant logging the error to the console with small emoji
// this current strategy isn't correct and isn't happening in the correct place
// if we want to display something in the view, that code should be in the view and not in the model
// therefore, let's go back to our code in the view and implement a new method there responsible for displaying that error message
// first, we grab the HTML element code from index that has the class of error:
/*
<!-- <div class="error">
            <div>
              <svg>
                <use href="src/img/icons.svg#icon-alert-triangle"></use>
              </svg>
            </div>
            <p>No recipes found for your query. Please try again!</p>
          </div> -->
*/
// we'll put this in the view after the spinner
// renderError() {}
// as always when we create some new markup, let's create a new markup variable
// remember, we need to replace src/img/icons.svg with the ${icons} variable
// and we want to have a custom message, not hard-coded, but passed into this method
// let's add a parameter for that
// let's clear the parent element
// we should use this combination in renderError and renderSpinner above it:
// this.#clear();
// this.#parentElement.insertAdjacentHTML('afterbegin', markup);
// the code will be the same for each method
// the abstraction of this.#clear() makes it a lot cleaner in the code

// right now, in the model, we are handling the error like this:
// console.error(`${err} 💥💥💥💥`);
// that isn't what we want, though
// we want a way of getting this error into the view
// the model and the view are only connected by the controller
// it'll be the controller that will call the recipeView
// it'll be in the catch block of controlRecipes in the controller:
/*
recipeView.render(model.state.recipe);
} catch (err) {
  console.log(err);
  recipeView.renderError();  
}
*/
// so, recipeView.renderError() and then some message
// but what is this message going to look like?
// from where are we going to get it?
// because we have the same problem as before:
// in the helpers functions, whenever we got this error:
/*
if (!res.ok) throw new Error(`${data.message} (${res.status})`);
    return data;
    } catch(err) {
        throw err;
    }
*/
// it wasn't automatically propagated down to this async function in model.js:
// const data = await getJSON(`${API_URL}/${id}`); 
// which was actually calling the getJSON function
// we therefore had to re-throw the error in helpers.js to mark the whole promise as rejected so we could get into the model.js catch block
// now we're here again with the same problem
// if we get an error in model.js, then the whole loadRecipe promise will also not get rejected 
// and we'll never enter the recipe.render catch block in controller.js
// we will have to do the same thing as before which is to throw the error in model.js again:
/*
console.error(`${err} 💥💥💥💥`);
throw err;
*/
// between console.error and throw, we'll now have access to the exact same error object which we didn't previously
// we can use the same thing in controller.js as well, changing:
/*
recipeView.render(model.state.recipe);
} catch (err) {
  console.error(err);
  recipeView.renderError();
}
*/
// to (removing the console.log):
/*
recipeView.render(model.state.recipe);
} catch (err) {
  recipeView.renderError(`${err} 💥💥💥💥`);
}
*/
// here, now, our error handling is complete
// we now have a way of rendering it to the user interface and will be able to access the exact same error we got access to in the load recipe function
// however, the error message we now get is not meaningful and therefore not that useful to anyone using this application
// let's create a more meaningful one, something like, we couldn't find that recipe, please try another one
// how should we pass in that message here?
// via recipeView.renderError()?
// no, the error message should be an intrinsic property of the view itself
// cut it from controller
// in the view, under class RecipeView, we'll add another private field:
// #errorMessage = 'We could not find that recipe. Please try another one!';
// then, in the view under renderError, we'll pass in a message or, if none, set a default, which will be the above message
// in the catch portion of the code, we don't pass anything
// by doing so, we are back to having no code in our controller that is regarded as belonging to the view
// instead, the message is then by default set to the error message, which we have set as the error message for the entire object
// we now have a nice, robust error handling strategy we'll be able to use for other errors in the future
// for example, when there aren't any search results for some search terms

// let's implement a method in recipeView.js for success messages
// it will be called renderMessage and have the class of message:
/*
renderMessage(message = this.#message) {
  const markup = `
    <div class="message">
      <div>
        <svg>
          <use href="${icons}#icon-smile"></use>
        </svg>
      </div>
      <p>${message}</p>
    </div>
  `;
}
*/
// the icon will be different than previously: #icon-smile, rather than alert
// at the top of the code, under class RecipeView, we will add:
// #message = '';
// for now, it'll remain empty as we don't yet have or need a success message


// Implementing Search Results - Part 1

// handling the event of a user searching for recipes
// loading those search results and rendering them
// as we focus on user searches, and loading and rendering those search results, we need to implement the model, the view, and the controller binding everything together
// usually it's easiest to start with the data -- the model -- which means starting to make API calls in order to load search results
// once we have that part working, we can then render the results onscreen and also care about the actual event
// let's go to the model and start implementing the search functionality
// as before, we going to create a function that will be exported so it can be used by the controller:
/*
export const loadSearchResults = async function(query) {}
*/
// since it will be performing AJAX calls, it's going to be an async function
// because the function will be called by the controller, it'll be the controller telling the function for what it will search, passing a query-like string which can be pulled into the API calls
// we'll need a try catch block
// in the catch block we'll do the same as before, logging the error and then throwing it
// so that eventually we'll be able to use it in the controller
// let's implement the functionality
// let's go back to our documentations page where we get all recipes
// making a get request to this path
// the way we add a search paramenter is with a question mark and then search equals, in our case, pizza, and that is the search query
// we can already see the results for pizza
// this is the URL we need to call in our AJAX request
// in model, we can, as before, use the get JSON method
// that will fetch the data and convert it to JSON and create an error if something goes wrong in the process
// get JSON returns a promise
// we await that here and store it in data, as always
// then we add the URL in a template literal
// const data = await getJSON(`https://forkify-api.herokuapp.com/api/v2/recipes?search=pizza`)
// now we have to replace everything in it to make this work
// the first thing is to replace the URL with the API URL we already have in our configuration file
// API URL already includes recipes
// usually a URL also ends in a slash, so we add the slash to the URL in the config file and take it out in model
// const data = await getJSON('${API_URL}${id}');
// then ?search will be followed by our query:
// const data = await getJSON(`${API_URL}?search=${query}`)
// in model, let's call the function and see what we get:
// loadSearchResults('pizza');
// the logged data result we get is coming from model line 35
// we aren't getting back the complete recipe object in the console
// it's only some of the data so we can display it in the search results without the unneeeded elements like ingredients
// we'll want to take this data and store it into our state making changes to it first
// we will create some new objects based on the data we receive here
// in model, we start with:
// data.data.recipes
// this is the array of all the objects
// now we want to create a new array which contains the new objects where the property names are different
// let's map over this and each element is going to be a recipe
// here we will return a new object, copying code from above: id, title, publisher, and image url
// recipe becomes rec
// this will return an array of new objects
/* 
data.data.recipes.map(rec => {
  return {
    id: rec.id,
    title: rec.title,
    publisher: rec.publisher,
    image: rec.image_url
  }
})
*/
// where should we store it?
// in model, we'll put it into our state
// the state contains all the data we need to build our application
// let's call this one search
// all the data about the application might as well include the search query itself
// let's create a new object then specify the query which we'll start as an empty string
// then the results, starting as an empty array
/*
export const state = {
  recipe: {},
  search: {
    query: '',
    results: []
  }
};
*/
// the state should contain all the data about the application
// in this case, we might not even need the query data for now, but it's a good idea to already store it in the state for the day we may need it
// for example, we might want to add some analytics in the future to find out which queries are mode the most
// first, we will set:
/* 
try {
  state.search.query = query;
*/
// then we'll store the data:
// state.search.query = data.data.recipes.map
// let's see if everything worked:
// console.log(state.search.results);
// we find that we have exactly the kind of array we had before
// the imaage URL we had before is indeed called image
// everything has the same format as before
// we want everything to have the same names throughout the entire application
// we want to call this function in the controller
// in the controller, then, we will create a new function above const init = function () that will be like a new controller
// this one will also need to be an asynchronous function
// as always, we'll add a try catch block and log the error
// here, in try, we want to call the loadSearchResults we just built with model.loadSearchResults
// here, too, we'll need to pass in the query but, for now, we'll do that manually
// we also need to await this
// but we don't store any results because, like the loadRecipe function, this one also doesn't return anything
// it only manipulates the state
// we should be able to console.log the error in the controller and still get access to the results
// first, we need to call this function:
// console.log(state.search.results)
// later, we'll hook this up to an event listener
// we get status not defined because it needs to be model.state.search.results
// and now our log show 59 search results for pizza
/*
const controlSearchResults = async function() {
  try {
    await model.loadSearchResults('pizza')
    console.log(model.state.search.results);
  } catch(err) {
      console.log(err);
    }
};
controlSearchResults();
*/
// instead of only searching for pizza, we want to get our query from the input field on the website search page
// we also want to start the process of loading the search results
// we only want that to happend when the search button is clicked
// let's create a view only for the search part -- the search field, the search button -- and then another, different view to render the search results
// it's a good idea to keep every view really focused, especially as they're in different places
// this view isn't going to render anything
// instead, it will give us the content of the search input field
// getting that input data has to do with the DOM
// so it should be in a view and not in a controller, correct?
// if we want to be lazy, we could select the element we want, get the value, and then use that as our query, but this is clearly about the DOM
// in order to follow our architecture, we'll create a new view: searchView.js
// just as before, we'll create a class called SearchView
// we won't export that class but rather an instance, so an object created by that class
// without passing in any data:
// export default new SearchView();

// as before, we'll have a parent element
// we'll set that to #parentEl = document.querySelector();
// in the HTML, we have the entire form called search which has the input field and the search button -- this is the element to select, the one with the class of search, so .search
// we'll set that to #parentEl = document.querySelector('.search');
// again, this class isn't going to render anything
// all we want is to get the query and eventually to listen for the click event on the button
// let's create a method we will call from the controller called getQuery
// all this will do is return this.#parentElement -- that's going to be the search
// from there, we want to select the input field with the class search__field
// we'll select this child element using a querySelector
// then simply get the value of that
/*
 getQuery() {
  return.this.#parentEl.querySelector('.search__field').value;
 }
*/
// we could have written this exact same code here in the controller instead of in searchView
// but that wouldn't make any sense, as the controller isn't concerned about the DOM at all
// we don't want to have any DOM elements in the controller; in fact, we don't even want to know what the DOM looks like
// to get the searchView into the controller, we can add, third from the top of the code:
/*
import * as model from './model.js';
import recipeView from './views/recipeView.js;
import searchView from './views/searchView.js;
*/

// then we can get that query by saying searchView.getQuery();
// of course, there may be no query, in which case, let's add aanother guard clause
// if no query, return immediately: 
// if(!query) return;
// await will be changed from looking for 'pizza' to query
/*
const controlSearchResults = async function() {
  try {
    const query = searchView.getQuery();
    if(!query) return;

    await model.loadSearchResults(query)
    console.log(model.state.search.results);
  } catch(err) {
      console.log(err);
    }
};
controlSearchResults();
*/
// because the controller function runs right in the beginning when the application loads, before there is a search value, there can be no result
// in order to make this work, we need to listen for the event of clicking the search button or submitting the search form
// only on those events do we want to call this controller function
// in order to do that, we'll once again use the publisher subscriber pattern, which we did here:
// recipeView.addHandlerRender(controlRecipes);
// we will listen for the event in searchView and then pass the controller function -- the handler function -- into the method we'll build here
// so this addHandler, a search method, is going to be the publisher and the search results function is going to be the subscriber
// we'll take our parent element and add the event listener to it
// we won't be listening to the submit button but the entire form for the submit event
// this will then work no matter if the user clicks the submit button or hits enter while typing the query
// we can't call the handler immediately as we need to first prevent the default action -- otherwise, the page is going to reload
// so, e.preventDefault();
// only after that can we call the handler function
/*
  getQuery() {
    return.this.#parentEl.querySelector('.search__field').value;
  }

  addHandlerSearch(handler){
    this.#parentEl.addEventListener('submit', function(e) {
      e.preventDefault();
      handler();
    });
  }
*/
// all we have to do now is call this method in pass in that function
// let's do that at the beginning:
/*
const init = function() {
  recipeView.addHandlerRender(controlRecipes);
  searchView.addHandlerSearch(controlSearchResults);
};
init();
*/
// in the HTML search field, if we try 'pizza', we get 59 data as search results, the exact same ones we had previously
// if we try 'avocado', we get 39 search results all with 'avocado' in the title
// after we submit the search, we should clear out the search field
// let's add another small method for that in the view, below getQuery()
// this encapsulates it nicely inside of searchView
// for simplicity, as it's barely one line of code, it could be in the controller,but we want to keep everything separated
// that will make it so much easier and better to add features in the future
// then we set getQuery() to empty:
/*
  clearInput() {
    this.#parentEl.querySelector('.search__field').value = '';
  }
*/

// add comment to code to make it easier to understand in the future:
/*
const controlSearchResults = async function() {
  try {
    // 1) Get search query
    const query = searchView.getQuery();
    if(!query) return;

    // 2) Load search results
    await model.loadSearchResults(query)

    // 3) Render results
    console.log(model.state.search.results);
  } catch(err) {
      console.log(err);
    }
};
// right now our rendering is only a console.log
// but in 1) when we get a search query, we can immediately also clear it afterwards
// or, in fact, in order to keep this controller even simpler, we can do that right in the getQuery method in searchView.js
// we can make this clearInput method private, so we're not going to use it outside
/* 
  #clearInput() {
      this.#parentEl.querySelector('search__field').value = '';
  }
*/
// call the clear input method
// first, we need to store the query
// then we return the query
/*
  getQuery() {
    const query = this.#parentEl.querySelector('.search__field').value;
    this.#clearInput();
    return query;
  }
*/
// in the HTML page search field, we enter "pasta"
// the field is then cleared
// and in the console we then get 45 results about pasta, so it works fine
// in the next section, we will implement a second view that will render all the search results in the HTML page sidebar


// Implementing Search Results - Part 2

// let's now render the search results by creating a new view
// we want to create a resultsView
// this will contain a render we can call with the search results -- that's the data that will be taken in 
// we also want to have a render method which will render the data to our user interface
// we'll create the resultsView.js
// and, within it, the class Results View
// this view will be similar to recipeView.js
// we'll have a parentElement, data, messages
// we'll need the same render method, renderSpinner
// we'll need to display the spinner while the data is being fetched, in this case, the search results
// we might also need to render an error
// it's time to create a parent class
// this will allow us to reuse all current methods on all view, that is, on all objects created through all the view classes
// therefore, in views, create View.js
// in View, let's create a new class called View and immediately export it
// let's make it a default export
// we'll be exporting the class itself because we're not going to create any instances of this view -- we'll only use it as a parent class of all the other child views
// in recipeView, let's import that parent class at the very top:
// import View from './View.js';
// don't even need the .js at the end, but nice to keep it there for consistency
// from recipeView to View, we can copy everything that should be common to all the views of that parent class
// one thing that needs to be changed:
// with Parcel and Babel, inheritance between truly private fields and methods doesn't reallly work yet
// it was nice to use the native JS way of protected methods and properties, but we can't really use it anymoe
// might be possible in the future, but for now, we have to go back to protected fields and methods:
// swap out ".#" for "._"
// and change method names from # to _, from truly private to only protected using the underscore convention
// we'll be extracting the View class elements from the RecipeView class
// we'll need all the render methods
// everything except methods for generating the markup because that will be unique for every single view
// also the handler will be unique to each view
// after creating View, rendering a spinner, for example, will be really easy
// all the view will have that method and be able to call it thanks to the parentElement property in each view
// it will know too which element it should attach the spinner because the parentElement will be unique to every single view
// move searchView renders to View
// now in recipeView need to extend RecipeView:
// class Recipe View extends View
// as icons is not defined in View, we'll have to:
// import icons from 'url:../../img/icons.svg';

// without any code yet in the resultsView, we'll already be able to add a spinner to the search results
// first, we need to import the View
// import View from './View.js';
// ResultsView is just another child class of View
// parentElement should be the results element in the index, an unordered list
/* 
class ResultsView extends View {
  _parentEl = document.querySelector('.results');
}
*/
// then, in resultsView.js, we have to export default as before and a new instance of this view
// this way, there can only be one ResultsView
// export default new ResultsView();
// then, here in controller, we can immediately import that without having to create the instance manually:
// import resultsView from './views/resultsView.js';
// now we should be able to display the spinner
// let'd do that at the very beginning:
/*
const controlSearchResults = async function()  try {
  resultsView.renderSpinner();
}
*/
// parentEl is incorrect; should be parentElement spelled out, so to correct:
/* 
class ResultsView extends View {
  _parentElement = document.querySelector('.results');
}
*/
// now we have a nicely loading spinner with our search results
// all without writing any new code as it's now inheriting that method from its parent class
// if we log the resultsView and enter a search term in the HTML, we can see the whole prototype chain in the console
// we see the parent element
// we don't have any methods already in the class, but we do in the parent class:
// render, renderError, Spinner, and Message

// it's time to create the generateMarkup method in the resultsView
// all the child views should have this method in the View as the render method relies on that
// this.generateMarkup needs to exist in order for the render method to be able to create the markup and insert that HTML into the DOM
// let's create that preview as a template literal in resultsView
// we need to put our data here, but where are those search results?
// with all of the structure, it might be hard to follow where it is
// we'll start by calling the render method and logging the search results
// additionally, we also want resultsView.render because like renderSpinner, resultsView also inherits render
// then, into that, we pass whatever we want to be rendered in the controller:
// resultsView.render(model.state.search.results);
// 
/*
  _generateMarkup() {
    return `
      <li class="preview">
            <a class="preview__link preview__link--active" href="#23456">
              <figure class="preview__fig">
                <img src="src/img/test-1.jpg" alt="Test" />
              </figure>
              <div class="preview__data">
                <h4 class="preview__title">Pasta with Tomato Cream ...</h4>
                <p class="preview__publisher">The Pioneer Woman</p>
                <div class="preview__user-generated">
                  <svg>
                    <use href="src/img/icons.svg#icon-user"></use>
                  </svg>
                </div>
              </div>
            </a>
          </li>
    `
  }
*/
// then, in the render in View.js, we see that it takes this data and puts it into this._data:
/*
render(data) {
  this._data = data;
}
*/
// if, in resultsView, we log this._data, we should see that it is taking the data from the search results
// we also see something appearing: the pre-formatted HMTL, since the method there is already returning it
// and the view then takes that data and renders it in the user interface
// let's now create this method
// this is an array, so we'll need to loop over it
// in fact, we don't want to simply return this, but we want to return a whole string containing one of these elements for each of the search results in the array
// we'll return this._data and then map over it
// we did that before with the ingredients where, at the end, we joined everything together so there would be a string we returned
// return this._data.map().join('');
// we could put this code into the map function, but instead, we'll create another method down here to make this cleaner
// we move the return preview code from _generateMarkup() to here:
/* 
_generateMarkupPreview() {
  return `
      <li class="preview">
            <a class="preview__link preview__link--active" href="#23456">
              <figure class="preview__fig">
                <img src="src/img/test-1.jpg" alt="Test" />
              </figure>
              <div class="preview__data">
                <h4 class="preview__title">Pasta with Tomato Cream ...</h4>
                <p class="preview__publisher">The Pioneer Woman</p>
                <div class="preview__user-generated">
                  <svg>
                    <use href="src/img/icons.svg#icon-user"></use>
                  </svg>
                </div>
              </div>
            </a>
          </li>
    `;
}
*/
// now we need to fill it with real data: id, image, publisher, and title
// to start, we need the id here in order to build the link so when we click it, that will change the hash in the URL, which, in turn, will trigger the loading of a recipe
// first, we need to pass in the result:
// _generateMarkupPreview(result)
// then we set up the result.id:
// <a class="preview__link preview__link--active" href="#${result.id}">
// then the result.image:
// <img src="${result.image}" alt="Test">
// the result.title:
// <h4 class="preview__title">${result.title}</h4>
// then here the publisher:
// <p class="preview__publisher">${result.publisher}</p>
// we'll need to replace the icons in all of them, too:
// first, we'll import them:
// import icons from 'url:../../img/icons.svg';
// then we'll place them here:
// <use href="${icons}#icon-user"></use>
// testing this, we see that it works:
// we now get exactly the recipe on which we're clicking
// for example, when Pizza Casserole is clicked, the ID in the URL is changed
// as is the recipe appearing in the HTML view
// to fix icon, we need to take away this class of active in _generateMarkupPreview from:
// <a class="preview__link preview__link--active" href="#23456">
// leaving:
// <a class="preview__link" href="${result.id}">
// we also need to take away this class for now:
/*
  <div class="preview__user-generated">
    <svg>
      <use href="src/img/icons.svg#icon-user"></use>
    </svg>
  </div>
</div>
*/
// <img src="${result.image}" alt="${result.title}" />
// <h4 class="preview__title">${result.title}</h4>

// we see the state we had here before is gone, so let's activate the hot module reloading right below the last import in the controller
// remember with parcel we can do this:
/* 
if (module.hot) {
  module.hot.accept();
}
*/

// as state now persists, we can delete the user icon from the recipeView:
/*
            <svg>
              <use href="src/img/icons.svg#icon-user"></use>
            </svg>
*/
// with state persisting, we will not be re-rendering what's already in place

// what happens when we search for something that doesn't exist?
// enter "fsfsdfsfdef"
// we still get a success
// we also still get the data, but the recipe array is now empty
// the array is also empty coming from the state
// in this case, we want to render an error message saying there is no result for that query
// we start by creating an error message in resultsView below _parentElement saying there was no result for that query:
// _errorMessage = 'No recipe found for your query! Please try again ;)';
// _errorMessage = 'No recipe found for your query! Please try again ;)';
// _message = '';
// how will we display this errorMessage on the parentElement?
// we could do that here in generateMarkup by checking if the array is empty, and if it is, rendering the errorMessage
// however, we can also do that directly in the render method in the View, automatically, right as we receive the data -- that makes more sense
// so, right when the render method is first called and first receives the data, we can immediately check if the data exists
// up unitl now, we only assumed there was data with which we can generate some markup
// as always, it's a good idea to check if the data exists
// that's true no matter if we receive a simple object or an entire array of objects, which is the case of the results
// let's add a guard clause in View directly under render(data):
// if (!data) return this.renderError();
// if there's no data, we want to immediately return and render the error -- we can do all that in one line
// we don't have to pass in any message because we automatically get the message from this._errorMessage

// however, with our current case, this check isn't enough because we do, in fact, get data
// it's just an empty array, so in this case we want to treat the empty array as though we received no data
// current set-up only works for undefined and null
// now we want to check if the received data is an array and is empty
// we do that by saying if there is no data or if the data is an array and it's empty
// we use a helper function on the Array constructor, isAarry, to check that out
// if it's an array and its data.length is zero, exit this function immediately and render the error
/*
if (!data || (Array.isArray(data) && data.length === 0)) return this.renderError();
*/
// testing in HTML app with pizza as search term works, as there are results
// testing with sadsafsdfdf as search term also works, as there are no results but we get our error message of "No recipes found for your query! Please try again ;)"

// we implemented the event that the user searches
// we asynchronously loaded the search results and rendered them to our user interface
// with that, we're done


// Implementing Pagination - Part 1

// we have 59 results for the search term pizza but they're all displayed at once
// not user friendly at all
// in our demo application, we only have 10 results on a page
// we can then go to the next page and get the next 10 results
// that's what we have to figure out how to create
// let's think about what we have to do here
// remember, it's the control search results function that are responsible for rendering the search results here:
// model.states.search.results
// let's create a function that will take in the page we want to render and then only return the results we want to render on that page
// let's call this new function getSearchResultsPage in the model and also export it:
// export const getSearchResultsPage 
// this isn't going to be an async function because we already have the search results loaded at this point
// when we call this function, all we want is to reach into the state and get the data for the page being requested
// export const getSearchResultsPage = function(page) {}
// what we will return is a part of the results, which is the array above in the model
// and then we want to return only a part of it, so that's a slice
// for the first page, we want to return results one to ten
// in zero-based array numbering, that's zero to nine
// we'll create a start variable set to zero for now
// and we'll create an end variable set to nine
/*
export const getSearchResultsPage = function(page) {

  const start = 0;
  const end = 9;

  return state.search.results.slice(0, 9)
}
*/
// we don't want to hard code these values
// rather, we want to calculate them based on the page
// we want to start at a certain point and end at a certain point
// but we want to calculate these values dynamically
// the easiest way is to take the page number, subtract one, then multiply it by the number of results we want on the page
// if we request page one, that's one minus ones, zero, and zero times 10 is zero
// for the end parameter, page one times 10 is 10, and the slice method doesn't include the last value we pass in, so 10 gets us to nine
/*
const start = (page - 1)
const end = page * 10;

return state.search.results.slice(start, end);
*/
// now let's refactor this code
// this is important data about our application and so should go into the state
// let's call that resultsPerPage and set it to 10:
/*
export const state = {
  recipe: {},
  search: {
    query '',
    results: [],
    resultsPerPage: 10,
    },
};
*/
// below, instead of 10, we'll have:
// const end = page * state.search.resultsPerPage;
// we can do even better, as the 10 value for resultsPerPage in the state above look like a magic number, coming out of nowhere
// in our configuration file, we can create another constant to export that value
// if, at some future point, we want to change the results we want per page, we can come to the config file and do that
// export const RES_PER_PAGE = 10;
// let's import this into model
// import { API_URL, RES_PER_PAGE }
// back in our controller, previously we pulled results this way:
// resultsView.render(model.state.search.results);
// now, we only want some results, so we can call the new function we created to start wit page one:
// resultsView.render(model.getSearchResultsPage(1));
// when we now test this with a live search, instead of 59 results, we now only get 10
// be aware, if you don't see a change in the results with this test, you may need to stop and start Parcel
// testing pages two and three returns new results
// may have to turn off hot module reload to give run a clean test
// to finish this part, in model, we should store the inoming page number in the state because later it'll be important, when we display the page number, to know which page we're on
/*
export const getSearchResultsPage = function (page) {
  state.search.page = page;
}
*/
// we can set the page to one by default
/*
export const state = {
  recipe: {},
  search: {
    query: '',
    results: [],
    page: 1,
    resultsPerPage: RES_PER_PAGE,
  }
};
*/
// finally, we can make this even better by saying that by default, the page should be that default
// if we don't pass anything into the page, the page will become the default
/*
export const getSearchResultsPage = function (page = state.search.page) {
  state.search.page = page;
}
*/
// in controller, then, we can remove the 1 we had before:
// resultsView.render(model.getSearchResultsPage());
// and we still get our 10 results upon entering our search term


// Implementing Pagination - Part 2

// we will finish building the pagination feature
// let's think about some different scenarios
// the buttons we want to render in the app are not always the same
// in our first scenario, we're on page one; therefore, only the next button is showing -- there is no button to go back
// second scenario: if we had less than 10 results -- only one search results page -- there's be no buttons ata all
// third scenario: on another page that isn't the first, we'd have a button to go back and another to go forward
// fourth scenario: if we're on the last page of the search results, then we only have a back button
// since we have to account for all of these different scenarios, let's implement a new view for this pagination
// in views, we create a new file called paginationView.js
// let's copy code to it from resultsView to modify:
/*
import View from './View.js';
import icons from 'url:../../img/icons.svg';

class PaginationView extends View {
    _parentEl = document.querySelector('.pagination');
}
*/
// the div element with a class of pagination already contains the template with back and next page buttons
// for now, let's complete the setup
// just as all other classes, we have to have  a generate markup method here
// this is the method the render method will call in order to generate the markup of the view we're working on
// every view that renders something to the user interface needs a generate markup method
/*
class PaginationView extends View {
    _parentEl = document.querySelector('.pagination');

    _generateMarkup() {
      // Page 1 and there are other pages

      // Page 1 and there are no other pages

      // Last page

      // Other page
    }
}
*/
// we'll now account for the four scenarios in generateMarkup
// what data do we need to figure out if we're on page one and if there are other pages?
// we'll need the entire search object from the state object in model
// it contains all the search results, the current page, and the resulsts per page
// we'll need all this data to compute which buttons should be displayed
/*
search: {
  query: '',
  results: [],
  page: 1,
  resultsPerPage: RES_PER_PAGE,
}
*/
// in controller, let's call the render function so we can parse the data we need and can then use it
// when do we actually want to display the pagination?
// right at the moment we're also displaying the search results
// we get the search query, load the search results, render the results, then also render the initial pagination buttons
// we need to export this view from paginationView so we can import it into the controller:
// export default new PaginationView();
// we import that into the controller:
// import PaginationView from './views/paginationView.js';
// that view has a render method on it that we put into the controller:
// paginationView.render(model.state.search);
// now, through the magic of the view class, we now get access to this data we just passed in, this._data = data, which is now the entire search results object 
// in order to figure out if we're on page one and there are other pages, we need to know how many pages there are
// so, in paginationView under _generateMarkup, we'll compute that
// we need the number of results divided by the number of results per page
// for example, 60 results with 10 results per page would mean six pages
// the number of results comes from this._data.results
// results (in model) is the entire array that contains all the search results
// we then divide that by results per page, the configuration constant that we previously set to 10
// const numPages = this._data.results / this._data.resultsPerPage
// when we log numPages to the console, we get NaN, not a number -- why?
// upon examination, this._data.results is the entire array, whereas what we want is the numerical value of the length of the array:
// const numPages = this._data.results.length / this._data.resultsPerPage
// when we log this, we get 5.9 pages, which we want to rund the next highest integer
// for that we use Math.ceil to make the 5.9 six
// const numPages = Math.ceil(this._data.results.length / this._data.resultsPerPage);
// let's do a check here
// if(this._data.page === 1);
// in paginationView, if we're currently on page one, it's very important that we actually have the current page in this state whenever the getSearchResultsPage method is being called with some value
// we're testing if we're on page one and there are other pages
// that means the current page needs to be less than the number of pages, or
// the number pages, numPages, is greater than one, which is our first check
// let's return this string of page 1 and others because we know that this will then get printed
/* 
if(this._data.page === 1 && numPages > 1) {
  return 'page 1, others';
  }
*/
// being on the last page means that the current page is the same as the number of pages
// so data.page is equal to the number of pages
/* 
if(this._data.page === 1 && numPages > 1) {
  return 'page 1, others';
  }

  if(this._data.page === numPages) {}
*/
// in the current exmaple we have six pages
//  if the current page is number six, that means we're on the last page
// so let's then return last page:
/*
  if(this._data.page === numPages) {
    return 'last page'
  }
*/
// and the other page: means that the current page is less than the number of pages
/*
  if(this._data.page < numPages) {
    return 'other page'
  }
*/
// if none of the above scenarios is met, that means we are on page one and there are no other pages
// in which case, we can only return one page
// return 'only 1 page'
// in the case of the 'last page' calculation
// if(this._data.page === numPages)
// but that's not really true
// if we only had one, numPages would be one, then all the above would be true, so numPages also needs to be greather than one
// if(this._data.page === numPages && numPages > 1)
// to return 'last page'
// if we test being on page 2 using:
// resultsView.render(model.getSearchResultsPage(2));
// we then see other page rendered in the application when we enter in a search term

// now let's create the markup
// grab from HTML the code for going to the previous page
// we want this, for example, when we need that one button when we're on the last page
/*
if(this._data.page === numPages && numPages > 1) {
  return `
    <button class="btn--inline pagination__btn--prev">
      <svg class="search__icon">
        <use href="src/img/icons.svg#icon-arrow-left"></use>
      </svg>
      <span>Page 1</span>
    </button>
  `;
}
*/
// what is the page we want to go to here?
// <span>Page (number)</span>
// we need this number
// that page is the current page minus one, so:
// <span>Page ${this._data.page - 1}</span>

// we're using this._data.page a lot, so let's store it in a variable, below _generateMarkup() near the top of paginationView:
// const curPage = this._data.page;
// let's replace this._data.page with curPage everywhere

// replace the icons:
// <use href="${icons}#icon-arrow-left"></use>

// on Page 1, we need the opposite
// only one button, but one that takes us to the next page
// grab markup from index:
/*
<button class="btn--inline pagination__btn--next">
  <span>Page 3</span>
  <svg class="search__icon">
    <use href="src/img/icons.svg#icon-arrow-right"></use>
  </svg>
</button>
*/
/*
if(this._data.page === numPages && numPages > 1) {
  return `
    <button class="btn--inline pagination__btn--next">
      <span>Page ${curPage + 1}</span>
      <svg class="search__icon">
        <use href="${icons}#icon-arrow-right"></use>
      </svg>
    </button>
  `;
}
*/

// for the Other page, we want to have the markup for both buttons
// first the button to go back:
/*
if(curPage < numPages) {
  return `
    <button class="btn--inline pagination__btn--prev">
      <svg class="search__icon">
        <use href="${icons}#icon-arrow-left"></use>
      </svg>
      <span>${curPage - 1}</span>
    </button>
  `;
}
*/

// and then also add the button to go forward:
/*
if(curPage < numPages) {
  return `
    <button class="btn--inline pagination__btn--prev">
      <svg class="search__icon">
        <use href="${icons}#icon-arrow-left"></use>
      </svg>
      <span>${curPage - 1}</span>
    </button>
    <button class="btn--inline pagination__btn--next">
      <span>${curPage + 1}</span>
      <svg class="search__icon">
        <use href="${icons}#icon-arrow-right"></use>
      </svg>
    </button>
  `;
}
*/

// and then we're on Page 1 when we return nothing because we don't want to render any button
// if there are no other pages, there's nowhere to go
/*
return 'only 1 page'
*/

// testing:
// page 1 renders Page 2 button
// page 4 renders Page 3 back and Page 5 forward buttons
// last page renders only Page 5 back button and no forward button

// next, we need to add an event listener to the buttons so we can go to them and see them displayed
// button code is common across these scenarios and could be refactored via generate markup button method, but that will be left as a personal challenge
// here we'll go straight to adding the event listener
// as before in recipeView, we'll be using the publisher subscriber pattern
// we'll create a publisher -- a function that is listening for the event -- which receives a handler function, in our case a controller 
// we'll then be able to listen for the vent in the view where it makes sense, while being able to handle the event from the controller
// let's add that method here:
/* 
addHandlerClick(handler) {
}
*/
// here we're going to use event delegation because there are going to be two buttons but we won't want to listen to each individually
// instead, we'll add the event listener to the common parent element
/* 
addHandlerClick(handler) {
  this._parentElement.addEventListener()
}
*/
// this time we're listening for a click
// and we have a function, because we can't immediately call the handler coming in because, first, we need to figure out which button was clicked based on the event
/* 
addHandlerClick(handler) {
  this._parentElement.addEventListener('click', function(e) {
  })
}
*/
// so that's event delegation
// we create a button element and select the closest button element to the clicked element
// if the clicked element is the e.target we then use closest, which is an amazing method
// here we will look for the element with the class btn--inline
// the closest method is a bit like query selector, only instead of searching down the tree for childern it looks up for parents
/*
addHandlerClick(handler) {
  this._parentElement.addEventListener('click', function(e) {
    const btn = e.target.closest('btn--inline')
  })
}
*/

// to see that this works, let's now create our controller above const init
// this controller will be executed whenever a click happens on one of the buttons
/*
const controlPagination = function() {
  console.log('Pag controller');
}
*/
// to const init we'll now add:
// paginationView.addHandlerClick();
// calling addHandlerClick in paginationView will, in turn, call addEventListener so we can start listening for the click event on this._parentElement
// test through addHandlerClick in paginationView:
// add console.log(btn)
// add handler();
// then, when you click on previous page button in the HTML:
// we're still on that previous page
// btn element logs to the console
// the handler function ran which then also logged 'Pag controller' to the console

// problem: when we click on the page 5 button, how will JS know it shoulld display the results of page number 5?
// we need to establish a connection between the DOM and our code
// we can do that using custon data attributes
// we can create a data attribute on each of the buttons indicating which page we want to display
// for Page 1 and there are other pages:
/*
        if(curPage === 1 && numPages > 1) {
            return `
              <button data-goto="${curPage - 1}" class="btn--inline pagination___btn--next">
                <span>Page ${curPage + 1}</span>
                <svg class="search__icon">
                <use href="${icons}#icon-arrow-right"></use>
                </svg>
              </button>
            }
*/

// for last page it is:
/*
        if(curPage === numPages && numPages > 1) {
            return `
              <button data-goto="${curPage - 1}" class="btn--inline pagination___btn--prev">
                <svg class="search__icon">
                  <use href="${icons}#icon-arrow-left"></use>
                </svg>
                <span>Page ${curPage - 1}</span>
              </button>
            `;
          }
*/

// for other page it is:
/*
        if(curPage < numPages) {
            return `
            <button data-goto="${curPage - 1}" class="btn--inline pagination__btn--prev">
                <svg class="search__icon">
                    <use href="${icons}#icon-arrow-left"></use>
                </svg>
                <span>${curPage - 1}</span>
            </button>
            <button data-goto="${curPage + 1}" class="btn--inline pagination__btn--next">
                <span>${curPage + 1}</span>
                <svg class="search__icon">
                    <use href="${icons}#icon-arrow-right"></use>
                </svg>
            </button>
        `;
    }
*/

// we can get that number by setting up in paginationView under addHandlerClick(handler):
// const goToPage = bthn.dataset.goto;

// first, we need another guard clause -- if there is no button, return immediately -- under const btn in paginationView:
// if (!btn) return;

// we can take the number, pass it back to the controller
// then, in the controller, we can finally use it to render the results on the page we want using the getResultsPage method:
/*
const goToPage = +btn.dataset.goto;

handler(goToPage);
*/

// our handler in the controller now needs to accept this value (above const init function):
/* 
const controlPagination = function(goToPage) {

}
*/

// finally, what should happen in the UI once we click the Page 5 button?
// we should get the search results for Page 5 rendered
// new buttons should be rendered, too
// the bottom left button should change to Page 4
// the bottom right to Page 6

// to render new results and new pagination buttons in the controller:
/* 
const controlPagination = function(goToPage) {
  
  resultsView.render(model.getSearchResultsPage(goToPage));

  paginationView.render(model.state.search);
};
*/
// when we get search results with this new page, say 4, then in the model state.search.page gets updated with that new value
// state.search.object is then different and that is the object we then pass into rendering the new pagination

// this works because render will overwrite the markup that we there previously
// that's because we have the clear method in place in the view

// let's clean up the code a little in paginationView:
/*
            const goToPage = +btn.dataset.goto;
            handler(goToPage);
*/


// Project Planning 2

// core functionality is what we see in our flowchart:
// search functionality, displaying pagination, displaying any selected recipe
// let's thinkg about how we'll implement our next features
// based on our user stories, our next feature was a functionality for changing the servings of a displayed recipe
// should be quite easy:
// all we have to do is listen for and handle events on the change servings buttons
// then update the recipe and render it again

// the next feature is the bookmarking functionality
// a little bit more complex to implement
// whenver the user bookmarks a recipe we want to then render that bookmark in a special bookmarks panel
// we also want to update the button in the recipe and rerender the recipe
// whenever a user clicks a bookmark that's the other event that we want to render that a recipe has been clicked
// here will need two events
// we want to be able to store this personalized bookmark data in the browser and read it back when the page is loaded the next time
// whenever there's a new bookmark, we store all it with all the other bookmarks in local storage, then we load all the bookmarks back from local storage and render them


// Updating Recipe Servings

// add another controller in controller:
/*
const controlServings = function() {

}
*/
// we keep calling these functions "controllers" because we're using the model-view-controller pattern
// they could be called handlers, because in the end that's what they are -- event handlers that will run whenever some event happens
// in this case, this controller will be executed when the user clicks one of the HTML buttons to increase or decrease the servings
// that will increase the other numbers in the recipe and adjust all of the ingredients
// the controller will be very simple
// we'll have to make it update the recipe servings in the state, update the underlying the data
// then update the recipe view as that view will be affected by controlling the servings
// in this case, we have no servings view, because these buttons and everything that happens wehn we click on them is already in the recipe view
// in the model we'd like to have a method which does that for us
// as always, we don't want to manipulate data in the controller
// instead, we delegate that task to the model, which is all about the data
// in model, we'll want to have a method called update servings into which we can pass the new servings:
/*
(in controller)
model.updateServings(6);
*/
// let's now go to the model and implement this (at the bottom):
/*
export const updateServings = function(newServings) {}
*/
// this function will take in the number of new serivngs
// then reach into the state and the recipe ingredients then change the quantity of each ingredient

// each ingredient is an object and contains the quantity
// we want to do something for each of these ingredients, but we don't want a new array
// in each iteration of the foreach loop we have the current ingredient
// ing.quantity should become something new
/*
export const updateServings = function(newServings) {
  state.recipe.ingredients.foreach(ing => {
    ing.quantity = 
    });
};
*/
// how do we calculate this new quantity?
// new quantity equals old quantity times new servings divided by old servings
/*
export const updateServings = function(newServings) {
  state.recipe.ingredients.foreach(ing => {
    ing.quantity = (ing.quantity * newServings) / state.recipe.servings;
    });
};
*/
// now that are changing all the ingredients, in order to finish, we also need to update the servings in the state
// if we tried to update the servings twice, by the second time, we'd still be using the old value of the two servings
// so we need to update the value in state
// we are doing it at the end of the function because otherwise we couldn't preserve this original value in state.recipe.servings
// state.recipe.servings = newServings;

// then we need to update the recipe view
// we will overwrite the complete recipe, basically, render it again
// exaclty, what we had higher up in the code in control recipes, taking the recipe out of the state and then rendering it
// (just above const init in controller)
// recipeView.render(model.state.recipe);
// correct foreach to forEach:
/*
export const updateServings = function(newServings) {
  state.recipe.ingredients.forEach(ing => {
    ing.quantity = (ing.quantity * newServings) / state.recipe.servings;
    });
};

// secondary problem:
// not taking into account the async nature of our application
// we're trying to control the servings after registering handler functions
// as of that time, though, no recipe has yet arrived from the API, so state.recipe is not yet defined
// we're then trying to read ingredients from a recipe that doesn't exist
// this is a great demonstration of a pitfall of working with Asynchronous JS
// solution is to test after we control the recipes, following:
// recipeView.render(model.state.recipe);

// we want the controller to run whenever we click one of the buttons in the recipe view
// we'll create a new event listener in the recipe view where these buttons already exists
// in recipeView, under addHandlerRender, we'll create a new method:
/* 
addHandlerUpdateServings(handler) {
  this._parentElement.addEventListener('click', function(e) {
    const btn = e.target.closest('.btn--tiny')
  })
}
*/
// best way is to once again do event delegation
// we already have the parent element and can listen for events on it, then check if the click target is one of its buttons
// with event.target, the clicked element, we use the closest method, looking for elements with the button tiny class
// this is important because the user might click on the svg element instead of the button itself, and the closest method look for the closes tiny button
// if we're clicking outside of any of these buttons, then this closest method won't return an element but will return null -- we need to check for that, like before: if no button, then return
/* 
addHandlerUpdateServings(handler) {
  this._parentElement.addEventListener('click', function(e) {
    const btn = e.target.closest('.btn--tiny');
    if (!btn) return;
  })
}
*/
// now we need to connect this with a controller
// in controller, under const init and regit below recipeView.addHandlerRender:
// recipeView.addHandlerUpdateServings(controlServings);
// call handler in recipeView following if (!btn) return

// we don't want this controller to be the source for what should be the next number of servings
// that should come from the view because that's where the user is updating the servings
// to keep the controller as flexible as possible we can pass in newServings into updateServings
/*
const controlServings = function (newServings) {
  model.updateServings(newServings);
}
*/
// in the function, how will we determine the new servings:
// once again, we'll need to connect the user interface with the code
// for that, we ue the special data properties
// we'll go to our buttons in recipeView and add a new property so we can read the value from the add event listener of that property
// we want the current servings minus one
/*
<button class="btn--tiny btn--increase-servings" data-update-to="${this._data.servings - 1 }">
*/
// for the other button:
/*
<button class="btn--tiny btn--increase-servings" data-update-to="${this._data.servings + 1 }">
*/
// change confusing name of both buttons from:
// "btn--tiny btn--increase-servings"
// to:
// "btn--tiny btn--update-servings"
// btn__tiny is a class that is about styling and btn--update-servings is about functionality
// let's use the latter instead in addHandler UpdateServings:
// const btn = e.target.closest('.btn--update-servings');  

// now we can read that value:
// const updateTo = btn.dataset.updateTo;
// it's in camelCase because when there's a dash in the property name, that will be converted to camelCase notation
// we can use destructuring to make the code cleaner:
// const { updateTo } = btn.dataset;
// we need to convert btn.dataset to a number:
// const { updateTo } = +btn.dataset;
// above produces undefined in console, so have to remove destructuring:
// const updateTo - +btn.dataset.updateTo;

// button to reduce number of servings keeps going to and below zero -- handler needs a check on that condition
// if (updateTo > 0) handler(updateTo);

// let's restore the destructuring we had previously:
// const { updateTo } = btn.dataset;
// as updateTo is now a string, we'll convert that here:
// if (+updateTo > 0) handler(+updateTo);

// challenge:
// we're still updating entire view at once by rendering it again
// this takes time, especially downloading the image
// in the next lecture, we'll develop a simple algorithm to only update the DOM in where we want to update the markup:
// only the numbers of servings and quantitities, or example, leaving everything else


// Developing a DOM Updating Algorithm

// having to re-render the entire view and all of its HMTL elements will create unnecessary work and put too much strain on the browser
// let's create an update method we can use in this situation
// instead of calling the render method in the controller, we want to call the update method
// in place of:
// recipeView.render(model.state.recipe);
// we create:
// recipeView.update(model.state.recipe);
// the update will still need all the data like the render, but it'll only update text and DOM attributes without re-rendering the entire view
// we want this update method available in all the views as we'll use it in multiple situations in our project, not just to update the servings
// we'll call it update and it will receive some data
// update(data) {}

// let's grab the check from render and also the data
// that's because, once we update the data, we then want the view's data to become that new data
/* 
update(data) {
  if (!data || (Array.isArrya(data) && data.length === 0))
    return this.renderError();

  this._data = data;
}
*/
// we also need to generate some new markup as if we want to render a new view, even though we're just going to update the markup
// we still need the entire markup to compare to the old one
// in this method, we'll create new markup but not render it:
/* 
  this._data = data;
  const newMarkup = this._generateMarkup();
*/
// comparing the new HTML to the previous HTML, we'll only change the text and attributes that have changed from the old version to the new
// the markup we now have is just a string
// it will be very difficult to compare it to the DOM elements we have on the page
// to fix that, we can use a nice trick to convert this markup string to the DOM object that's living in the memory that we can use for comparison with the actual on the page
// let's first create newDOM:
// const newDOM = document;
// then we need to call a function called createRange:
// const newDOM = document.createRange();
// on the range we've created we then call another method called createContextualFragment:
// const newDOM = document.createRange().createContextualFragment();
// this is where we then pass in the string off markup, like a string of HTML:
// const newDOM = document.createRange().createContextualFragment(newMarkup);
// this method will then convert that string into real DOM node objects
// newDOM will become like a big object, a virtual DOM
// not on the page, but in our computer memory
// we can use that DOM as if it were a real one and do something like this:
// we can create newElements that is the newDOM on which we call querySelectorAll and select all the elements in there
// const newElements = newDOM.querySelectorAll('*');

// in order to compare the elements in the actual, on-the-page DOM to the one in memory, we first have to get the actual DOM's elements into our code
// let's select them and call them current elements:
// const curElements = this._parentElement.querySelectorAll('*');

// as const newElements returned a node list, we want to convert new and curElements into a real array using Array.from():
/*
const newElements = Array.from(newDOM.querySelectorAll('*'));
const curElements = Array.from(this._parentElement.querySelectorAll('*'));
*/

// let's now compare newElements and curElements one by one
// we're going to loop over the newElements array
// in its callback function we'll have the current element as newEl and we'll also need access to the current index so we can grab the current element from this arry
// we'll need to loop over the two arrays at the same time
// for that, we'll need the index so we can say the current element is equal to current elements at position i
/*
newElements.forEach((newEl, i) => {
  const curEl = curElements[i];
  });
*/
// how will we compare these two elements, current element and new element?
// there's a handy method availabe on all nodes: isEqualNode()
// let's use this node to our advantage
// if the new element is not equal to the current element, then we want to change the text content off the current element to the text content of the new
// this updates our DOM only in places where it has changed
/*
if (!newEl.isEqualNode(curEl)) {
  curEl.textContent = newEl.textContent;
}
*/

// this poses a problem now
// the current code replaces the entire container, which doesn't work
// we need to find a way of determining if an element only contains text as that is the only thing we want to replace
// there is a very nice property available on all nodes called nodeValue
// its value will be null if the node is an element, but if it is text then we'll get that content
// so, new element with first child node selected
// this will return a node
// only the first child node will, if it is text, have some kind of thext here, so the text should not be empty yet different from an empty string
// let's also trim any white space here
/*
if (
  !newEl.isEqualNode(curEl) && newEl.firstChild.nodeValue.trim() !== ''
) {
  curEl.textContent = newEl.textContent;
}
*/
// let's add some optional chaining as the first child might not always exist:
/*
if (
  !newEl.isEqualNode(curEl) && 
  newEl.firstChild?.nodeValue.trim() !== ''
)
*/

// whenever an element changes, we also want to change its attributes
// let's do that here as well, but not in the conditional block which only executes on elements that contain text
// instead, we only want to change the attributes when the new element is different from the current one
/*
// updates changed TEXT
if (
  !newEl.isEqualNode(curEl) && newEl.firstChild.nodeValue.trim() !== ''
) {
  curEl.textContent = newEl.textContent;
}

// updates changed ATTRIBUTES
  if(!newEL.isEqualNode(curEl))
*/

// we can use the attributes property on an element
// let's convert the object to an array then loop over it and copy all the attributes from one element to the other
// for each of the elements we want to set the attribute using that method
/*
  if(!newEL.isEqualNode(curEl))
    Array.rom(newEl.attributes).forEach(attr => curEl.setAttribute(attr.name, attr.value)
  );
*/

// next feature: when a recipe is selected in the sidebar by clicking on it, we want it to stay selected even when the cursor moves off of it
// we can now use the update algorithm to update the entire sidebar list of search results whenever we click on one of the results
// we start with the results view, where we'll need the logic for marking the current recipe
// the selected link (result) gets a special class: preview__link--active
// we want to give that class to the anchor element if result.id is the same as the id in the current URL
// we start by determining that id which is at window.location.hash
// we want to read everything except the first element:
/*
_generateMarkupPreview(result) {
  const id = window.location.hash.slice(1);
 */
// then we want to conditionally add that class
// we can write a simple template literal here
// if the result.id is the same as the current id, then the result of this expression should become this class name
// otherwise, an empty string
/*
return `
  <li class="preview">
    <a class="preview__link" ${
      result.id === id ?  'preview__link--active' : ''
    }
*/
// in the controller we want to:
// 0) Update results view to mark selected search result
// resultsView.update(model.getSearchResultsPage());
// we could use .render instead of .update with much of the same functionality, except that the images would flicker again following the clicking of an element as they had all been re-rendered

// when the page is reloaded, no recipes appear in the sidebar
// our application is trying to update that view
// if the page loads with an id, the recipe will load too, even without a search preceding it
// in view, the update(data) method has a check that needs removing so the update isn't being called with an empty array rendering an error
// directly below update(data) we'll remove:
/*
  if(!data || (Array.isArray(data) && data.length === 0))
    return this.renderError();
*/


// Implementing Bookmarks - Part 1

// we'll be adding a handler to the recipe so the user can bookmark the recipe
// that will render or update the recipe via the bookmark button
// to create this, we'll need to implement a lot of stuff

// a small bug to fix:
// page back and forward buttons don't change their numbers after a new recipe search has been returned
// in model, when search results are loaded (loadSearchResults), the state is set to 1
// when we move to another page, the variable gets updated but the state is never reset to 1
// to fix this in model, just before catch (err):
// state.search.page = 1;

// with that bug fixed, we'll add a new function in model that we'll use from the controller
// this will receive a recipe and set it as a bookmark
// at the bottom of model.js:
// export const addBookmark = function()
// we don't yet have an array for recipe bookmarks in model
// adding a bookmark means pushing a recipe into this array
/*
},
bookmarks: [],
*/
// now push the recipe object in the array:
/*
export const addBookmark = function(recipe){
  //  Add bookmark
  state.bookmarks.push(recipe);
}
*/
// mark current recipe as bookmark
// this then allows us to display this current recipe as bookmarked in the recipe view
// setting a new property on this recipe object
/*
export const addBookmark = function(recipe){
  //  Add bookmark
  state.bookmarks.push(recipe);

  // Mark current recipe as bookmark
  if(recipe.id === state.recipe.id) state.recipe.bookmarked = true;
};
*/

// let's create a controller for adding a new bookmark
// above const init = function()
/*
const controlAddBookmark = function() {
  model.addBookmark(model.state.recipe);
}
*/
// we need a way of calling this controller function
// it should happen when we click on the bookmark button
// the icon for it is wrong
// in recipe view:
// <use href="${icons}#icon-bookmark-fill">
// should be:
// <use href="${icons}#icon-bookmark">

// the parent element is a button whose class="btn--round"
// let's add another class to it, "btn--bookmark"
// now we want to listen for clicks on this element
// however, to keep this view simple, we won't select this element directly
// instead, we'll again do event delegations
// let's add another function above _generateMarkup():
/*
addHandlerAddBookmark(handler) {}
*/
// this will receive a handler function
// in this case, the controller created a moment ago
/*
addHandlerAddBookmark(handler) {
  this._parentElement.addEventListener('click', function(e) {})
}
*/
// this is necessary because the button with this button bookmark class we're trying to select doesn't exist at the time the application and page are loaded
// and it's impossible to add an event listener to an element that doesn't exist
// this is another great use case for event delegation
// we'll listen for the event on a parent element then try to figure out if the click actually happened on the element we're looking for
/*
addHandlerAddBookmark(handler) {
  this._parentElement.addEventListener('click', function(e) {
    const btn = e.target.closest('.btn--bookmark');
  })
}
*/
// then the same guard clause: if there is no button, return; otherwise, call the handler
/*
addHandlerAddBookmark(handler) {
  this._parentElement.addEventListener('click', function(e) {
    const btn = e.target.closest('.btn--bookmark');
    if (!btn) return;
    handler();
  });
}
*/
// now, in the controller, we have to call this method:
/*
const init = function() {
  recipeView.addHandlerRender(controlRecipes);
  recipeView.addHandlerUpdateServings(controlServings);
  recipeView.addHandlerAddBookmark(controlAddBookmark);
  recipeView.addHandlerSearch(controlSearchResults);
  paginationView.addHandlerClick(controlPagination);
}
*/
// now we want to go back to our view and say, if bookmarked is true, then render the fill bookmark icon, and if not, then nothing:
// <use href="${icons}#icon-bookmark${this._data.bookmarked ? '-fill' : '' }"></use>

// finally, to make this work, we have to update the entire recipe in the controller
// this is why we created the update method earlier
// without it, we'd have to update the entire view
// with it, we only update the the element that has changed, model.state.recipe:
/*
const controlAddBookmark = function() {
  model.addBookmark(model.state.recipe);
  recipeView.update(model.state.recipe);
};
*/

// currently in the app, if we create more than one bookmark, the bookmarks will be gone and bookmarked will no longer be set to true
// as we load each new recipe, it's happening from scratch, loaded from the API
// we're not loading the recipe from the bookmarks
// we will now use the data we store in the bookmarks array and the state to mark any recipe we set as bookmarked, if it's already in the bookmarks array
// in the model, where we have our recipe loading function, we get all this data and store it in the state
// we can now check if there's already a recipe with the same ID in the bookmarks state
// if there is, we'll set the current recipe we just loaded from the API as bookmarked true
// let's use the some method for arrays which returns true or false, great for doing an if check like this
// in this case, some means any
// this method will loop over an array and then return true if any of them has true for the condition we specify here
// if there's any bookmark which has bookmark.id equal to the id we just received, then we want the current recipe -- which is state.recipe -- to be bookmarked, so bookmark equal to true
// and otherwise, false
/*
if (state.bookmarks.some(bookmark => bookmark.id === id))
  state.recipe.bookmarked = true;
else state.recipe.bookmarked = false;
*/

// when we click on the bookmark button in the app a second time, we want to remove it from the bookmarks
// we need another method or function in our model that will remove a bookmark, delete the ID of that recipe from the bookmarks array
// this is a common pattern in programming: adding something, we get the entire set of data; deleting something, we only get the ID
// export const deleteBookmark = function(id) {}
// we want to delete the recipe with that particular ID from the bookmarks array
// we use the splice method, for which we'll need the index where the element is located in the array, and then how many items we want to delete:
/*
export const deleteBookmark = function(id) {

  state.bookmarks.splice(index, 1);
}
*/
// we can calculate the index by using our old friend the find index method
// we're looking for the element whose ID is equal to the ID that's been passed in
// there will be one bookmark for which that condition is true
/*
export const deleteBookmark = function(id) {
  const index = state.bookmarks.findIndex(el => el.id === id);
  state.bookmarks.splice(index, 1);
}
*/
// for the element for which this condition is true, its index will be returned
// we'll then take that index and delete (splice) it from the array
// finally, let's mark the current recipe as not a bookmark anymore
/*
// Mark current recipe as NOT bookmarked
if (recipe.id === state.recipe.id) state.recipe.bookmarked = false;
*/
// now we need to use this function, as always, only in the controller
// the controlAddBookmark function will be executed whenever we click on the bookmark button
// we now need to control what exactly should happen in that case
// when do we want to add a bookmark?
// only when the recipe is not yet bookmarked
// if recipe bookmarked is false, then bookmark it
// if true, delete the bookmark
/*
const controlAddBookmark = function() {
  if (!model.state.recipe.bookmarked) model.addBookmark(model.state.recipe);
  if (model.state.recipe.bookmarked) model.deleteBookmark(model.state.recipe.id);
}
*/
// bug that needs correcting -- should be id instead of recipe.id
/*
// Mark current recipe as NOT bookmarked
if (id === state.recipe.id) state.recipe.bookmarked = false;
*/
// code now mistakenly deleting new bookmark
// correction requires adding else:
/*
const controlAddBookmark = function() {
  if (!model.state.recipe.bookmarked) model.addBookmark(model.state.recipe);
  else model.deleteBookmark(model.state.recipe.id);
}
*/


// implement bookmarks 2

// we will finish implementing the bookmarking functionality
// the only thing still missing is, when we bookmark a recipe, we want that recipe to display in the bookmarks panel

// to create the bookmarks view code, we can copy all the markup code we have in the results view
// rename class and export BookmarksView
// we also need to change the parent element, which in this case will be the unordered list called bookmarks_list
// the error message should be changed to indicate there aren't any bookmarks yet:
/*
class BookmarksView extends View {
    _parentEl = document.querySelector('.bookmarks_list');
    _errorMessage = 'No bookmarks yet. Find a nice recipe and bookmark it ;)';
    _message = '';
*/
// let's now include this in the controller, below import paginationView:
// import bookmarksView from './view/bookmarksView.js';
// whenever a new bookmark is added, we want to render the bookmarks view with all the bookmarks in the bookmarks array
// we have this render method and know we can call it on all views
// we add this under const controlAddBookmark
/*
// 3) Render bookmarks
bookmarksView.render(model.state.bookmarks)
*/
// due to a bug -- inability to select a just-bookmarked recipe -- each time we display a recipe, we should update the upper-right bookmarks panel so we can select or highlight the current recipe
// let's do that in the controlRecipes function, under resultsView.update:
// bookmarksView.update(model.state.bookmarks);

// we need to fix the fact that resultsView and bookmarksView generate the same markup
// we will implement a view that is kind of a parent to these two called previewView after the class name "preview"
// it can then contain all of the methods
// in the generate markup of previewView, we can the use resultsView and bookmarksView
// it won't have an error message, nor is the parent element important -- we can set it to an empty string:
/*
class PreviewView extends View {
    _parentEl = '';

*/
// remove this markup as we don't need any of it:
/*     _generateMarkup(result) {
        return this._data.map().join('');
    }
*/
// the preview view will only generate the markup for one of these preview elements
// in bookmarks view, we now get rid of this method:
/*
_generateMarkupPreview(result) {
...
  `:
}
*/
// now here comes the magic
// we'll use the previewView as a kind of child view of the bookmarksView and resultsView
// we'll import previewView below import View:
// import previewView from './previewView.js';
// as the render method on bookmarksView is called, it will set the data on the bookmarksView and then generate the markup
// when it calls the generateMarkup method in bookmarksView, it will get access to this._data, which we will then map over
// for each bookmark, we'll then want to render a preview
// however, we actually need to return a string from the generateMarkup method
// so that in the view, it can insert that markup into the DOM
// however, by having render in bookmarksView, preview.js, previewView.js will try to render some markup, so that's not going to work
// in View.js, we will add a second parameter to render called render which by default will be set to true
// render(data, render = true)
// if render is true, all stays the same
// if render is false, which we're about to set up, we will return the markup that was just generated
// why don't we simply call generate markup itself without messing with the whole render method?
// because we still need to set the data property to the data we passed in in the previewView
// then, in previewView, we can use the this kw
// in previewView, we need to replace result with this._data
// and in bookmarksView we want to render it and set the render parameter to false
/*
    _generateMarkup(result) {
        return this._data.map(bookmark => previewView.reader(bookmark, false)).join('');
*/
// in View, this code will be triggered by the false render parameter:
// if (!render) return markup;

// then, all the _generateMarkup() code in bookmarksView will become a string
// in the end, we'll end up with an array of strings
// because off map, we then join all off those strings together and end up with a big string with all the markup we want to render

// we need to copy the code from bookmarksView and put it in resultsView:
/*
    _generateMarkup(result) {
        return this._data.map(bookmark => previewView.reader(bookmark, false)).join('');
    }
*/
// change bookmark to result in new code
/*
    _generateMarkup(result) {
        return this._data.map(result => previewView.reader(result, false)).join('');
    }
*/
// import previewView from bookmarksView into resultsView, below View:
// import previewView from './previewView.js';

// now these two views, resultsView and bookmarksView, are essentially the same thing
// the only difference is that they have different parent elements and different error messages
// their main functionality, the way they generate the markup, is essentially the same for both
// in order to encapsulate that, we created another chid class in previeView

// to finish the bookmarks, we want them to persist between page loads
// right now, when a page is reloaded, any bookmark that was set up disappears entirely
// in the next lecture, we'll be entering our bookmarks data in local storage
// then, as we load the page, we'll be getting that data back

// Storing Bookmarks with Local Storage

// in this lecture, we'll make the bookmarks data persist across page loads
// for that we're going to use local storage
// when should bookmarks be stored?
// whenever a user bookmarks or unbookmarks a recipe
// in either case, the current bookmarks array needs to be store locally

// in model, let's add a function which we can then call on these two functions
// we don't need to export this one as we simply call it in the other two functions
// we call it persistBookmarks
// we give the item the name 'bookmarks'
// we need to set a string calling it JSON.stringify
// the object we want to convert to a string is state.bookmarks
/*
const persistBookmarks = function() {
  localStorage.setItem('bookmarks', JSON.stringify(state.bookmarks));
}
*/

// now we call this function in these two places:
// persistBookmarks();

// with bookmarks data in local storage, that doesn't mean it will magically show up in the application -- we haven't written any of that code yet
// when the page gets loaded, we want to run a method that renders the bookmarks
// the first step is getting the bookmarks out of local storage and into our code
// we'll write an initialization function in model:
/*
const init = function() {
  localStorage.getItem('bookmarks')
}
*/

// then we need to store that somewhere
// we don't want to store it directly in our state because this data may not be defined -- we may have nothing in storage
// so only if there is storage do we want state.bookmarks to be JSON.parse to conver the string back to an object
/*
const init = function() {
  const storage = localStorage.getItem('bookmarks');
  if (storage) state.bookmarks = JSON.parse(storage);
};
*/

// to remove a bug that is happening here, we need to add this code to bookmarksView after class BookmarkView extends View:
/*
addHandlerRender(handler) {
  window.addEventListener('load', handler);
}
*/

// at the bottom of controller, let's create the handler function:
/*
const controlBookmarks = function() {
  bookmarksView.render(model.state.bookmarks)
}
*/

// now we add this at the top of const init:
// bookmarksView.addHandlerRender(controlBookmarks);

// finally, in model, let's add a quick function for debugging
// clearBookmarks, which, during development, will do just that:
/*
const clearBookmarks = function() {
  localStorage.clear('bookmarks');
};
clearBookmarks();
*/

// to run clearBookmarks successfully, init() needs to be commented out first


// Project Planning III

// let's discuss our next step in implementing this project
// at this point, we've implemented all the features from steps one through seven
// only steps eight, nine, and 10 are left to complete
// they are all about the user being able to upload their own recipes
// whenever the user clicks the ad recipe button that's in the menu bar, we want to display a recipe editor
// like a model window containing a form which will pop up
// on that form we'll have to bind an event handler
// when the use submits that form to create a new recipe, we want to asynchronously upload it to the API
// we also want to render that recipe and add it to the user's bookmarks
// finally, all this will be set up so that only the user that uploaded a recipe will be able to see it -- that recipe will belong to that user

// Uploading a New Recipe - Part 1

// let's start with feature that uploads a new recipe and the ability to open the model window which contains the form for adding the new recipe
// in the demo version, we click add recipe which opens the form
// then we click the x or outside the form to close that window

// copy and paste code from paginationView.js into addRecipeView.js to edit
// edit code:
/*
import View from './View.js';
import icons from 'url:../../img/icons.svg';

class AddRecipeView extends View {
    _parentElement = document.querySelector('.pagination');

    _generateMarkup() {}
}
export default new AddRecipeView();
*/

// this view will be different from the other views because we already have the HTML for it in index.html
// the form we want to display is already in the HTML code
// so showing the window and the overlay will be as simple as removing the hidden class from both of these elements
// the main element in which we're interested is the upload element
// let's make it the parent element of AddRecipeView:
/*
class AddRecipeView extends View {
    _parentElement = document.querySelector('.upload');

    _generateMarkup() {}
}
*/

// we also have some other elements to add
// the window element to start:
/*
class AddRecipeView extends View {
    _parentElement = document.querySelector('.upload');

    _window = document.querySelector()

    _generateMarkup() {}
}
*/
// add '.add-recipe-window' as selector
// add '.overlay' as selector

// now we need the buttons to click to open the window and to close it
// the button to open the window we grab from index.html:
// _btnOpen = document.querySelector('.nav__btn--add-recipe');
// then the button to close the window:
// _btnClose = document.querySelector('.btn--close-modal'); 

// now let's listen for the events of the open and close buttons being clicked
// as always, we'll do that in a method called addHandler something, in this case:
/*
addHandlerShowWindow() {}
*/

// here we will want to select the button off a click:
/*
addHandlerShowWindow() {
  this._btnOpen.addEventListener('click', function() {})
}
*/

// when the click happens, what do we want to do?
// we want to take the overlay in the window and remove the hidden class
// so that's this.overlay.classList.rem
// however, instead of .rem to remove, we can also use toggle
// toggle will add the class if it isn't there and will remove the class if it is there
// this will make it a lot easier to reuse this class
/*
addHandlerShowWindow() {
  this._btnOpen.addEventListener('click', function() {
    this._overlay.classList.toggle('hidden');
    this._window.classList.toggle('hidden');
  });
}
*/

// we want this to be called as soon as the page loads
// in this case, this has nothing to do with any controller because there is nothing special happening here that the controller needs to tell us about
// when this click happens on the button open, the window will show
// the controller doesn't need to be involved in any of this and therefore we can run this funciton as soon as this object is created
// so we're going to add a constructor method
// since this is a child class, we need to start by calling super
/*
constructor() {
  super();
}
*/
// only after that can we use the this kw
// then this.addHandlerShow Window
// this is only going to be used inside of this class, so let's add an underscore to mark it as protected:
/*
constructor() {
  super();
  this._addHandlerShow Window();
}
*/
// while the controller does not have any role in showing this window directly, we still have to import the addRecipeView object at the top of its code
// otherwise, this object will never be created:
// import addRecipeView from './views/addRecipeView.js';
// reloading, we get a class list undefined -- a bug
// the error is that we're using the this kw inside of a handler
// the this kw inside of a handler function points to the element to which that listener is attached
// in this case, btnOpen
// let's export the entire addEventListener function into another method calling it with the correct this kw bound to it
// we want to call this toggleWindow()
// the this below points to the current object because, otherwise, the this kws inside of this function would be the button to which the event listener is attached
/*
toggleWindow() {
  this._overlay.classList.toggle('hidden');
  this._window.classList.toggle('hidden');
}
*/
// now all we have to do is to close that form when we click this button or click outside the window
/*
_addHandlerHideWindow() {
  this._btnClose.addEventListener('click', this.toggleWindow.bind(this));
  this._overlay.addEventListener('click', this.toggleWindow.bind(this));
}
*/

// next, let's handle the upload button on the form
// when we click it, we need to get all the data out of the form
// the data that's already filling it comes from the the HTML as a preset for developing purposes
// by the end, we'll remove it
// let's create a method to handle the click on that button which is the form submission
// we'll listen or an event right on the parent element which is the upload itself
/*
addHandlerUpload() {
  this._parentElement.addEventListener('submit', function(e) {
    e.preventDefault();
  });
}
*/
// first thing in the function, as always, is to prevent default
// how do we get access to all of these values?
// we could select these orm elements one by one and read the value property of each
// however, there's an easier way using something called form data, a modern browser API
// we can create a new FormData and into the form data constructor we have to pass in an element that is a form
// in this case, that form is the this kw, because we're inside a handler function and "this" points to this._parentElement, which is the upload form
/*
addHandlerUpload() {
  this._parentElement.addEventListener('submit', function(e) {
    e.preventDefault();
    const data = new FormData(this)
  });
}
*/
// this will return a weird object we can't really use, but we can spread that object into an array with all the fields and values
/*
addHandlerUpload() {
  this._parentElement.addEventListener('submit', function(e) {
    e.preventDefault();
    const data = [...new FormData(this)];
  });
}
*/
// what do we want to eventually do with this data?
// upload it to the API, which action is just another API call
// and API calls happen in the model, so we'll need a way of getting this data to the model
// we'll therefore need to create a controller function which will be the handler of this event
// let's create controlAddRecipe in the controller
// the function here will receive the new recipe data
/*
const controlAddRecipe = function(newRecipe) {}
*/
// then, at bottom of const init, we add:
/*
addRecipeView.addHandlerUpload(controlAddRecipe);
*/
// this is the same publisher-subscriber pattern we've used before
// in addRecipeView, we now need to accept this handler function and then call it:
/*
addHandlerUpload(handler) {
  this._parentElement.addEventListener('submit', function(e) {
    e.preventDefault();
    const data = [...new FormData(this)];
    handler(data);
  });
}
*/

// usually, our recipe data is an object and not an array of entries
// in JS, since ES2019, there is now a new, very handy method we can use to convert entries into an object
// let's rename data to dataArr for data array
// data itself is going to be object.fromEntries and then dataArray
// this method is opposite of the entries methods on arrays, taking an array of entries and converting it to an object 
/*
addHandlerUpload(handler) {
  this._parentElement.addEventListener('submit', function(e) {
    e.preventDefault();
    const dataArr = [...new FormData(this)];
    const data = Object.fromEntries(dataArr);
    handler(data);
  });
}
*/


// Uploading a New Recipe - Part 2

// we'll work on the model which be sending the recipe data to the Forkify API
// in our model, after the bookmarks, let's create a new function and export it
// this one will eventually make a request to the API, so it will be an async function that will receive the data for a new recipe
/*
export const uploadRecipe = async function(newRecipe) {}
*/
// the first task of this function is to take the raw input data and transform it into the same format as the data we get out of the API
// we need to put the data into one array and separate all the strings into quantity, unit, and descpription
// if we want to create an array of ingredient, the map method is always good for creating new arrays based on existing data
// to use map, we need an array, so let's convert the object here bck into an array
/*
export const uploadRecipe = async function(newRecipe) {
  const ingredients = object.entries(newRecipe)
}
*/
// then we want to filter this array
// we only want the properties that are called ingredient one through six
/*
export const uploadRecipe = async function(newRecipe) {
  const ingredients = object.entries(newRecipe).filter()
}
*/
// we need to call this function in the controller:
/*
const controlAddRecipe = function (newRecipe) {
  model.uploadRecipe(newRecipe);
};
*/
// filtering entries, we only want those where the first element fo the array starts with "ingredient"
// and the send element shouldn't be an empty string ("")
// so the condition we need to add for the filter is:
/*
  const ingredients = object.entries(newRecipe).filter(
    entry => entry[0].startsWith('ingredient') && entry[1] !== ''
  );
*/
// now we take the data out of the string and put it into an object
// for that, we use the map method
/*
  const ingredients = object.entries(newRecipe).filter(
    entry => entry[0].startsWith('ingredient') && entry[1] !== ''
  ).map(ing => {});
*/
// now we'll take each ingredient and split it by the comma
/*
  const ingredients = object.entries(newRecipe).filter(
    entry => entry[0].startsWith('ingredient') && entry[1] !== ''
  ).map(ing => {
      ing.split(',')
    });
*/
// let's make sure we remove any white space here using .replace
// we'll replace all the spaces with an empty string
/*
  const ingredients = object.entries(newRecipe).filter(
    entry => entry[0].startsWith('ingredient') && entry[1] !== ''
  ).map(ing => {
      ing.replaceAll(' ', '').split(',')
    });
*/
// this should now return an array of three elements
// let's deconstruct that array:
/*
  const ingredients = object.entries(newRecipe).filter(
    entry => entry[0].startsWith('ingredient') && entry[1] !== ''
  ).map(ing => {
      const [quantity, unit, description] = ing.replaceAll(' ', '').split(',')
    });
*/
// when there is no quantity value, we want it to be null, otherwise, it's a number
// currently, we still have strings
// we'll use the ternary operator
// if there's a quantity, convert that value to a number
// if not, that is, when quantity is an empty string, we return null
/*
      const [quantity, unit, description] = ing[1]
        .replaceAll(' ', '')
        .split(',');
      return { quantity: quantity ? +quantity : null, unit, description };
*/
// our format should always contain quantity, unit, description
// when we split the string, we want to have three parts
// to convert this to code, we want to create an ingredients array const:
/*
  const ingredients = object.entries(newRecipe).filter(
    entry => entry[0].startsWith('ingredient') && entry[1] !== ''
  ).map(ing => {
      const ingArr = ing[1]
        .replaceAll(' ', '')
        .split(',');
      const [quantity, unit, description] = ingArr

      return { quantity: quantity ? +quantity : null, unit, description };
    });
*/
// let's test whether the array has the length of three and, if it doesn't, create a new error and exit the function:
/*
      const ingArr = ing[1].replaceAll(' ', '').split(',');
      if (ingArr.length !== 3)
        throw new Error('Wrong ingredient format! Please use the correct format :)');

      const [quantity, unit, description] = ingArr;
*/
