import { addModule } from "./addModule.js";

export const requestHandler = (req, res) => {
  if (req.url === "/") {
    res.setHeader("Content-Type", "text/html");
    res.write("<html>");
    res.write("<head><title>Complete Coding</title></head>");
    res.write("<body>");
    res.write("<h1>Welcome to home. </h1>");
    res.write("<h2><a href='./calculator'>Link to Calculator</a></h2>");
    res.write("</body>");
    res.write("</html>");
    return res.end();
  }
  if (req.url === "/calculator") {
    res.setHeader("Content-Type", "text/html");
    res.write("<html>");
    res.write("<head><title>calculator</title></head>");
    res.write("<body>");
    res.write("<form method='POST' action='/calculate-result'>");
    res.write("<input type='number' name='num1'></input>");
    res.write("+");
    res.write("<input type='number' name='num2'></input>");
    res.write("<input type='submit' value='Add'></input>");
    res.write("</form>");
    res.write("</body>");
    res.write("</html>");
    return res.end();
  }
  if (req.url.toLowerCase() === "/calculate-result" && req.method === "POST") {
    const body = [];
    req.on("data", (chunk) => {
      body.push(chunk);
    });
    req.on("end", () => {
      const parsedBody = Buffer.concat(body).toString();
      const params = new URLSearchParams(parsedBody);
      const bodyObject = Object.fromEntries(params);
      console.log(bodyObject);
      const num1 = parseInt(bodyObject.num1);
      const num2 = parseInt(bodyObject.num2);
      const sum = addModule(num1, num2);
      res.write("<html>");
      res.write("<head><title>Result</title></head>");
      res.write("<body>");
      res.write(`<h1>The sum of ${num1} and ${num2} is ${sum}</h1>`);
      res.write("</body>");
      res.write("</html>");
      return res.end();
    });
    return;
  }
  res.setHeader("Content-Type", "text/html");
  res.write("<html>");
  res.write("<head><title>Complete Coding</title></head>");
  res.write("<body>");
  res.write("<h1>You are on a wrong url</h1>");
  res.write("</body>");
  res.write("</html>");
  return res.end();
};
