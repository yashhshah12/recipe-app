import { useEffect, useState } from 'react';
import reactLogo from './assets/react.svg';
import viteLogo from '/vite.svg';
import './App.css';

const cachereceipe = {};

function App() {
  const [searchInput, searchReceipe] = useState("");
  const [searchgrid, searchgridRecipe] = useState([]);
  const [modelreceipe, modalrecipeData] = useState(null);
  const [userSearch, userSearchinput] = useState(false);
  const [isSkeleton, isSkeletonLoding] = useState(false);
  const [initialMess, intialMesHandler] = useState("Welcome and search the recipe");


  useEffect(()=>{
    if (searchInput === "") {
      isSkeletonLoding(false)
      userSearchinput(false)
      searchgridRecipe([])
    return;
    }

    const time = setTimeout(() => {
      
    seardReceipedata();  
    }, 300);

    return ()=>{
      clearTimeout(time)
    };


  },[searchInput])


  const seardReceipedata = async () => {
    if (searchInput === "") {
      isSkeletonLoding(false); // Fixed typo from your original isSkeleton(false)
      return "";
    }

    
    searchgridRecipe([]);
    isSkeletonLoding(true);

    if (cachereceipe[searchInput]) {
      isSkeletonLoding(false);
      console.log("this is inside cacherepice ", cachereceipe[searchInput]);
      return searchgridRecipe(cachereceipe[searchInput]);
    }

    const response = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${searchInput}`);
    console.log(response);

    if (!response.ok) {
      return [];
    }

    if (searchInput === "") {
      return [];
    }

    const result = await response.json();
    console.log(result, "This is result");
    console.log(result);
    console.log(result.meals);

    isSkeletonLoding(false);
    userSearchinput(true);
    searchgridRecipe(result.meals || []);

    cachereceipe[searchInput] = result.meals;
    console.log(searchInput);
    console.log("This is for checking which type of data is retriving from internet to cache", cachereceipe[searchInput]);
    console.log(cachereceipe);
  };

  return (
    <>
      <div className='container'>
        <h1> 🍲 Recipe Finder</h1>
        
        <div className='control'>
          <input 
            type="text"
            value={searchInput}
            onChange={(e) => searchReceipe(e.target.value)}
            placeholder='search recipe..'
          />
          <button onClick={seardReceipedata}>Search</button>
        </div>

        <div className='grid'>
          {userSearch === false && isSkeleton === false ? (
            <div className='error-message'>
              {initialMess}
            </div>
          ) : searchgrid && searchgrid.length > 0 ? (
            searchgrid.map((meals) => (
              <div 
                className='meal-card'
                key={meals.idMeal}
                onClick={(e) => modalrecipeData(meals)}
              >
                <img src={meals.strMealThumb} alt="" />
                <h3>{meals.strMeal}</h3>
              </div>
            ))
          ) : isSkeleton === false && (
            <div className='error-message'>
              <h3>No recipes find</h3>
            </div>
          )}

          {isSkeleton && [...Array(6)].map((_, index) => (
            <div className='skeleton-card' key={index}>
              <div className='skeleton skeleton-img'></div>
              <div className='skeleton skeleton-text'></div>
            </div>
          ))}
        </div>

        {modelreceipe && (
          <div className='modal'>
            <div className='modal-content'>
              <img src={modelreceipe.strMealThumb} alt="" />
              <h3>{modelreceipe.strMeal}</h3>
              <p>{modelreceipe.strInstructions}</p>
              <button onClick={(e) => modalrecipeData(null)}>close</button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export default App;

// // This is a fake version of what React does behind the scenes
// function useState(initialValue) {
//   // 1. React takes whatever you passed in (like 'null') and saves it.
//   let internalData = initialValue; 
//
//   // 2. React creates a special messenger function to update that data.
//   const updaterFunction = function(newValue) {
//     internalData = newValue;
//     // (and it also triggers the screen to redraw)
//   };
//
//   // 3. React puts BOTH of them into a single array, and returns the array!
//   return [internalData, updaterFunction]; 
// }