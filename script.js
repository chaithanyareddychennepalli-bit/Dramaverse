const dramaDB = {
  korean: {
    romance: ["Crash Landing on You", "Goblin", "Business Proposal"],
    school: ["True Beauty", "Extraordinary You"],
    ceo: ["What's Wrong with Secretary Kim"],
    fantasy: ["Goblin", "Alchemy of Souls"]
  },
  chinese: {
    romance: ["Hidden Love", "Love O2O"],
    school: ["My Huckleberry Friends"],
    ceo: ["Boss and Me"],
    fantasy: ["Love Between Fairy and Devil"]
  },
  japanese: {
    romance: ["First Love"],
    school: ["Good Morning Call"],
    ceo: ["Rich Man Poor Woman"],
    fantasy: ["Alice in Borderland"]
  }
};

document.getElementById("btn").addEventListener("click", function() {
  const country = document.getElementById("country").value;
  const genre = document.getElementById("genre").value;

  if (!country || !genre) {
    alert("Please select country and genre");
    return;
  }

  let output = "<h3>Recommended Dramas</h3>";
  
  // FIXED LINE: Using backticks ` instead of single quotes '
  dramaDB[country][genre].forEach(drama => {
    output += `🎬 ${drama}<br>`; 
  });

  document.getElementById("result").innerHTML = output;
});