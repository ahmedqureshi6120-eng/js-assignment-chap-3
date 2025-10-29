// btn-1
document.querySelector(".btn-1").onclick = function() {
  var age = 15;
  alert("I'm " + age + " years old");
};

// btn-2
document.querySelector(".btn-2").onclick = function() {
  var visitCount = 14;
  alert("You have visited this site " + visitCount + " times");
};

//  btn-3
document.querySelector(".btn-3").onclick = function() {
  var birthYear = 2009;
  document.write(
    "<p style='font-size:24px; font-weight:bold;'>My birth year is " + birthYear + "</p>" +
    "<p style='font-size:24px; font-weight:bold;'>Data type of my declared variable is " + typeof(birthYear) + "</p>"
  );
};
document.querySelector(".btn-4").onclick = function() {
  
  var visitorName = "John Doe";    
  var productTitle = "T-shirt";     
  var quantity = 5;               

  document.write(
    "<p style='font-size:24px; font-weight:bold;'>" +
    visitorName + " ordered " + quantity + " " + productTitle +
    "(s) on XYZ Clothing store." +
    "</p>"
  );
};

