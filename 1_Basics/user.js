// Simple Node.js server

import fs from "fs";

export const userRequestHandler = (req, res) => {
  // process.exit(); // Exit after logging the request

  //res.setHeader('Content-Type', 'json');
  if (req.url === "/") { // Home route
    res.setHeader("Content-Type", "text/html");
    res.write("<html>");
    res.write("<head><title>Complete Coding</title></head>");
    res.write("<body><h1>Welcome to home. </h1></body>");
    res.write("</html>");
    return res.end(); // Return to prevent further execution
  } else if (req.url === "/products") { // Products route
    res.setHeader("Content-Type", "text/html");
    res.write("<html>");
    res.write("<head><title>Complete Coding</title></head>");
    res.write("<body><h1>Checkout our product</h1></body>");
    res.write("</html>");
    return res.end();
  } else if (req.url === "/input") { // New route for input form
    res.setHeader("Content-Type", "text/html");
    res.write("<h1>Welcome to Home page</h1>");
    res.write('<form action="/submit-details" method="POST">');
    res.write(
      '<input type="text" id="name" name="name" placeholder="Enter your name"><br><br>'
    );
    res.write('<label for="gender">Gender:</label>');
    res.write('<input type="radio" id="male" name="gender" value="male">');
    res.write('<label for="male">Male</label>');
    res.write('<input type="radio" id="female" name="gender" value="female">');
    res.write('<label for="female">Female</label><br><br>');
    res.write('<button type="submit">Submit</button>');
    res.write("</form>");
    return res.end();
  }
  else if (req.url.toLowerCase() === "/submit-details" && req.method === "POST") {



    // ************** HANDLING REQUEST ***************************
    
    const body=[];
    req.on('data',chunk =>{
      body.push(chunk);
    });
    req.on('end',() => {
      const fullBody = Buffer.concat(body).toString();
      console.log(fullBody);
      const params = new URLSearchParams(fullBody);
      // const bodyObject = {};
      // for (const [key,value] of params.entries()) {
      //   bodyObject[key] = value;
      // }

      const bodyObject = Object.fromEntries(params);
      console.log(bodyObject);
      fs.writeFile("input.txt", JSON.stringify(bodyObject),(err) =>{
        if(err) throw err;
        console.log("File written successfully");
      });
    })

    // *************************************************************

    res.statusCode = 302; // Redirect status code
    res.setHeader("Location", "/"); // Redirect to home page
  }

  res.setHeader("Content-Type", "text/html");
  res.write("<html>");
  res.write("<head><title>Complete Coding</title></head>");
  res.write("<body><h1>Like / Share / Subscribe</h1></body>");
  res.write("</html>");
  return res.end();

  // console.log(req);
  // process.exit(); // Exit after logging the request
};


