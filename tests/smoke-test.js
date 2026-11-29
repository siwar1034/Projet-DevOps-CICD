const http = require("http");

const options = {
  hostname: "localhost",
  port: 3000,
  path: "/health",
  method: "GET"
};

const req = http.request(options, (res) => {
  let data = "";

  res.on("data", (chunk) => {
    data += chunk;
  });

  res.on("end", () => {
    if (res.statusCode === 200) {
      console.log("SMOKE TEST PASSED");
      console.log(data);
      process.exit(0);
    } else {
      console.error("SMOKE TEST FAILED");
      console.error("Status:", res.statusCode);
      process.exit(1);
    }
  });
});

req.on("error", (error) => {
  console.error("SMOKE TEST FAILED");
  console.error(error.message);
  process.exit(1);
});

req.end();