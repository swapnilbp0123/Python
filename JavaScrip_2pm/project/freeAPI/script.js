const input=document.getElementById(`inn`);
const button=document.getElementById(`btn`);
const output=document.getElementById(`output`);
function getMovies ()
{
    fetch(`https://www.omdbapi.com/?s=${input.value}&pikey=33404f3`)
    
}