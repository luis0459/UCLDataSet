/**
 * Data Catalog Project Starter Code - SEA Stage 2
 *
 * This file is where you should be doing most of your work. You should
 * also make changes to the HTML and CSS files, but we want you to prioritize
 * demonstrating your understanding of data structures, and you'll do that
 * with the JavaScript code you write in this file.
 *
 * The comments in this file are only to help you learn how the starter code
 * works. The instructions for the project are in the README. That said, here
 * are the three things you should do first to learn about the starter code:
 * - 1 - Change something small in index.html or style.css, then ffrreload your
 *    browser and make sure you can see that change.
 * - 2 - On your browser, right click anywhere on the page and select
 *    "Inspect" to open the browser developer tools. Then, go to the "console"
 *    tab in the new window that opened up. This console is where you will see
 *    JavaScript errors and logs, which is extremely helpful for debugging.
 *    (These instructions assume you're using Chrome, opening developer tools
 *    may be different on other browsers. We suggest using Chrome.)
 * - 3 - Add another string to the titles array a few lines down. Reload your
 *    browser and observe what happens. You should see a fourth "card" appear
 *    with the string you added to the array, but a broken image.
 *
 */
// images to use
const ARSENAL_CREST_URL =
  "https://upload.wikimedia.org/wikipedia/en/thumb/5/53/Arsenal_FC.svg/500px-Arsenal_FC.svg.png";
const BARCELONA_CREST_URL =
  "https://upload.wikimedia.org/wikipedia/en/thumb/4/47/FC_Barcelona_%28crest%29.svg/500px-FC_Barcelona_%28crest%29.svg.png";
const DORTMUND_CREST_URL =
  "https://upload.wikimedia.org/wikipedia/commons/thumb/6/67/Borussia_Dortmund_logo.svg/500px-Borussia_Dortmund_logo.svg.png";
const BAYERN_CREST_URL =
  "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8d/FC_Bayern_M%C3%BCnchen_logo_%282024%29.svg/500px-FC_Bayern_M%C3%BCnchen_logo_%282024%29.svg.png";
const PSG_CREST_URL =
  "https://upload.wikimedia.org/wikipedia/en/thumb/a/a7/Paris_Saint-Germain_F.C..svg/500px-Paris_Saint-Germain_F.C..svg.png";
const RM_CREST_URL =
  "https://upload.wikimedia.org/wikipedia/en/thumb/5/56/Real_Madrid_CF.svg/500px-Real_Madrid_CF.svg.png";
const LFC_CREST_URL = 
  "https://upload.wikimedia.org/wikipedia/en/thumb/0/0c/Liverpool_FC.svg/500px-Liverpool_FC.svg.png";
const ACM_CREST_URL = 
  "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d0/Logo_of_AC_Milan.svg/330px-Logo_of_AC_Milan.svg.png";
const SLB_CREST_URL = 
  "https://upload.wikimedia.org/wikipedia/en/thumb/a/a2/SL_Benfica_logo.svg/500px-SL_Benfica_logo.svg.png";
const AST_CREST_URL = 
  "https://upload.wikimedia.org/wikipedia/en/thumb/9/9a/Aston_Villa_FC_new_crest.svg/330px-Aston_Villa_FC_new_crest.svg.png"

// array of team objects. This is the default set of teams
let myTeams = [
  { name: "Arsenal", scored: 31, dest: 3, topScorer: "Saka", tsGoals:6, url: ARSENAL_CREST_URL }, 
  { name: "Barcelona", scored: 43, dest: 3, topScorer: "Raphinha", tsGoals: 13, url: BARCELONA_CREST_URL },
  { name: "Borussia Dortmund", scored: 31, dest: 2, topScorer: "Guiassy", tsGoals: 13, url: DORTMUND_CREST_URL },
  { name: "Bayern Munchen", scored: 31, dest: 2, topScorer: "Kane", tsGoals: 11, url: BAYERN_CREST_URL },
  { name: "Paris Saint-Germain", scored: 38, dest:4, topScorer: "Dembele", tsGoals: 8, url: PSG_CREST_URL },
  { name: "Real Madrid", scored: 29, dest: 2, topScorer: "Vinicius Jr", tsGoals: 8, url: RM_CREST_URL }
];

// array of extra team objects
let extraTeams = [
  { name: "Liverpool", scored: 18, dest: 1, topScorer: "Luis Diaz", tsGoals:3, url: LFC_CREST_URL }, 
  { name: "AC Milan", scored: 15, dest: 0, topScorer: "Gimenez", tsGoals: 6, url: ACM_CREST_URL },
  { name: "Aston Villa", scored: 23, dest: 2, topScorer: "Rogers", tsGoals: 4, url: AST_CREST_URL },
  { name: "Benfica", scored: 21, dest: 1, topScorer: "Pavlidis", tsGoals: 7, url: SLB_CREST_URL }
];

// define standings 
let standings = ["KO", "RO16", "Quarter Finals", "Semi Finals", "Finals"];

// works with the dropdown sorting menu
function sortOptions(value)
{
  if (value == "display")
  {
    loadCards();
  }
  else if (value == "default")
  {
    resetOrder();
  }
  else if (value == "high")
  {
    sortTeamsHigh();
  }
  else if (value == "low")
  {
    sortTeamsLow();
  }
  else if (value == "standingHigh")
  {
    sortStandingHigh();
  }
  else if (value == "standingLow")
  {
    sortStandingLow();
  }
}

// This function adds cards the page to display the data in the array
function showCards() 
{
  const cardContainer = document.getElementById("card-container");
  // const clubInfo = document.getElementById("club-info");
  const templateCard = document.getElementById("club-info");
  cardContainer.innerHTML = "";

  // go thru each club
  for (let i = 0; i < myTeams.length; i++) 
  {
    let team = myTeams[i];

    let nextCard = templateCard.content.cloneNode(true); // Copy the template card
    // nextCard.style.display = "block";
    editCardContent(nextCard, team.name, team.scored, team.dest, team.topScorer, team.tsGoals, team.url);
    console.log(team.name);

    cardContainer.appendChild(nextCard); // Add new card to the container
    
  }
}

function editCardContent(card, newName, newScored, newDest, newTopScorer, newTsGoals, newImageURL) 
{
  const cardHeader = card.querySelector(".team-name");
  cardHeader.textContent = newName;

  const cardGoals = card.querySelector(".goals");
  cardGoals.textContent = "Total Goals: " + newScored;

  const cardStanding = card.querySelector(".standing");
  cardStanding.textContent = "Made it to: " + standings[newDest];

  const cardTopScorer = card.querySelector(".top-scorer");
  cardTopScorer.textContent = " Top Scorer: " + newTopScorer + "(" + newTsGoals + ")";

  const cardImage = card.querySelector(".crest");
  cardImage.src = newImageURL;
  cardImage.alt = newName + " *******";


  // You can use console.log to help you debug!
  // View the output by right clicking on your website,
  // select "Inspect", then click on the "Console" tab
  console.log("new card:", newName, "- html: ", card);
}

// displays the default order
function resetOrder()
{
myTeams = [
  { name: "Arsenal", scored: 31, dest: 3, topScorer: "Saka", tsGoals:6, url: ARSENAL_CREST_URL }, 
  { name: "Barcelona", scored: 43, dest: 3, topScorer: "Raphinha", tsGoals: 13, url: BARCELONA_CREST_URL },
  { name: "Borussia Dortmund", scored: 31, dest: 2, topScorer: "Guiassy", tsGoals: 13, url: DORTMUND_CREST_URL },
  { name: "Bayern Munchen", scored: 31, dest: 2, topScorer: "Kane", tsGoals: 11, url: BAYERN_CREST_URL },
  { name: "Paris Saint-Germain", scored: 38, dest:4, topScorer: "Dembele", tsGoals: 8, url: PSG_CREST_URL },
  { name: "Real Madrid", scored: 29, dest: 2, topScorer: "Vinicius Jr", tsGoals: 8, url: RM_CREST_URL }
];

  showCards()
}

// lets the user add a team
function addTeam(team)
{  
  let n;
  if (team === "Liverpool")
  {
    n = 0;
    myTeams.push(extraTeams[n]);
  }
  else if (team === "Milan")
  {
    n = 1;
    myTeams.push(extraTeams[n]);
  }
  else if (team === "AstonV") 
  {
    n = 2;
    myTeams.push(extraTeams[n]);
  }
  else if (team === "Benfica")
  {
    n = 3;
    myTeams.push(extraTeams[n]);
  }
  else if (team == "Add All")
  {
    for (let i = 0; i < extraTeams.length; i++)
    {
      myTeams.push(extraTeams[i]);
    }
  }
  showCards();
}
  // checking the console
  // console.log("**addTeam**");
  // for (let i = 0; i < myTeams.length; i++)
  // {
  //   console.log(myTeams[i].name);
  //   console.log("\n");
  // }

// sort the teams by most goals
function sortTeamsHigh()
{
  // loop for number of elements times
  for (let i = 0; i < myTeams.length; i++)
  {
   let maxIndex = i;
   // set element i as the current minimum 
   let maxElement = myTeams[i].scored;
  
   // compare the minElement to the rest of the array
   for (let j = i + 1; j < myTeams.length; j++)
   {
      // sorting from most to least
      if (myTeams[j].scored > myTeams[maxIndex].scored)
      {
        maxIndex = j;
        maxElement = myTeams[j].scored;
      }
      else if (myTeams[j].scored == myTeams[maxIndex].scored)
      {
        // sort by dest
        if (myTeams[j].dest > myTeams[maxIndex].dest)
        {
          maxIndex = j;
          maxElement = myTeams[j].scored;
        }
        if (myTeams[j].dest == myTeams[maxIndex].dest)
        {
          // sort by alphabetical order
          if (myTeams[j].name < myTeams[maxIndex].name)
          {
            maxIndex = j;
            maxElement = myTeams[j].scored;
          }
        }
      }
    }
    // swap 
    let temp = myTeams[i];
    myTeams[i] = myTeams[maxIndex];
    myTeams[maxIndex] = temp;
  }
  showCards();
}

// sorts the teams by least goals
function sortTeamsLow()
{
  for (let i = 0; i < myTeams.length; i++)
  {
    let minInedex = i;
    for (let j = i + 1; j < myTeams.length; j++)
    {
      // sorting by goals
      if (myTeams[j].scored < myTeams[minInedex].scored)
      {
        minInedex = j;
      }
      else if (myTeams[j].scored == myTeams[minInedex].scored)
      {
        // sort by standing
        if (myTeams[j].dest < myTeams[minInedex].dest)
        {
          minInedex = j;
        }
        if (myTeams[j].dest == myTeams[minInedex].dest)
        {
          // sort by alphabetical order
          if (myTeams[j].name < myTeams[minInedex].name)
          {
            minInedex = j;
          }
        }
      }
    }
    // swap
    let temp = myTeams[i];
    myTeams[i] = myTeams[minInedex];
    myTeams[minInedex] = temp;
  }
  showCards();
}

// sorts the teams based on standing from highest to lowest
function sortStandingHigh()
{
  // loop number of elements times
  for (let i = 0; i < myTeams.length; i++)
  {
    // set current i as current max
    let maxIndex = i;

    // cylce through the remaining indeces and compare them to the current max
    for (let j = i + 1; j < myTeams.length; j++)
    {
      // looking for highest standing
      if (myTeams[j].dest > myTeams[maxIndex].dest)
      {
        maxIndex = j;
      }
      // if both standings same, consider other comparisons
      else if (myTeams[j].dest == myTeams[maxIndex].dest)
      {
        // compare by goals scored
        if (myTeams[j].scored > myTeams[maxIndex].scored)
        {
          maxIndex = j;
        }
        else if (myTeams[j].scored == myTeams[maxIndex].scored)
        {
          // alphabetical order
          if (myTeams[j].name < myTeams[maxIndex].name)
            maxIndex = j;
        }
      }
    }
    // swap
    let temp = myTeams[i];
    myTeams[i] = myTeams[maxIndex];
    myTeams[maxIndex] = temp;
  }
  showCards();
}

// sorts the teams based on standing from lowest to highest
function sortStandingLow()
{
  // loop number of elements times
  for (let i = 0; i < myTeams.length; i++)
  {
    // set current i as current max
    let minIndex = i;

    // cylce through the remaining indeces and compare them to the current max
    for (let j = i + 1; j < myTeams.length; j++)
    {
      // looking for highest standing
      if (myTeams[j].dest < myTeams[minIndex].dest)
      {
        minIndex = j;
      }
      // if both standings same, consider other comparisons
      else if (myTeams[j].dest == myTeams[minIndex].dest)
      {
        // compare by goals scored
        if (myTeams[j].scored < myTeams[minIndex].scored)
        {
          minIndex = j;
        }
        else if (myTeams[j].scored == myTeams[minIndex].scored)
        {
          // alphabetical order
          if (myTeams[j].name < myTeams[minIndex].name)
            minIndex = j;
        }
      }
    }
    // swap
    let temp = myTeams[i];
    myTeams[i] = myTeams[minIndex];
    myTeams[minIndex] = temp;
  }
  showCards();
}

// checking the console
// console.log("**AFTER SORT**");
// for (let i = 0; i < myTeams.length; i++)
// {
//   console.log(myTeams[i].name);
//   console.log("\n");
// }

// This calls the addCards() function when the page is first loaded
document.addEventListener("DOMContentLoaded", showCards);

// button that reveals the winner
function revealChamp()
{
  // create new array
  let winner = [];
  // loop and find psg
  for (let i = 0; i < myTeams.length; i++)
  {
    if (myTeams[i].name === "Paris Saint-Germain")
    {
      // add that to the the new array
      winner.push(myTeams[i]);
    }
  }

  myTeams = winner;
  showCards();
}

// function removeLastCard() {
//   myTeams.pop(); // Remove last item in titles array
//   showCards(); // Call showCards again to refresh
// }

// function quoteAlert() {
//   console.log("Button Clicked!");
//   alert(
//     "I guess I can kiss heaven goodbye, because it got to be a sin to look this good!",
//   );
// }
