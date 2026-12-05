// Server is computer system which accept the user request
//  and as per user request it will responded with necessary action



import http from "http";

const server = http.createServer((req, res) => {
  res.write("hello from server");
  res.end();

  //   or
  // res.end("hello from server"); short ma ek line ma lakhva mate ni method 
});

const port = 2700;

server.listen(port, (err) => {
  if (err) {
    return console.log(err);
  }
  console.log(`server running on port ${port}`);
});


// how the server works 

// Browser (localhost:2700)
//         |  request
//         v
//    Node server (http.createServer)
//         |  req aave, function chale
//         v
//    res.write + res.end
//         |  response
//         v
// Browser ma "hello from server" dekhaynode