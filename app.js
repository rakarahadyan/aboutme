import express from "express";

const app = express();
const PORT = 3000;

app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).send(`
    <html>
      <head>
        <title>Home</title>
      </head>
      <body>
        <h1>Hello World!</h1>
      </body>
    </html>
  `);
});

app.get("/AboutMe", (req, res) => {
  res.status(200).send(`
    <html>
      <head>
        <title>About Me</title>
      </head>
      <body>
        <h1>About Me</h1>
        <p>Nama: Raka Rahadyan</p>
        <p>NIM: 23552011326</p>
        <p>Kelas: TIF RM 23B</p>
      </body>
    </html>
  `);
});


// GET
app.get("/user/raka", (req, res) => {
  res.status(200).json({
    message: "success",
    status: 200
  });
});

// POST
app.post("/user/raka", (req, res) => {
  res.status(200).json({
    message: "success",
    status: 200,
    data: req.body
  });
});

// PUT
app.put("/user/raka", (req, res) => {
  res.status(200).json({
    message: "success",
    status: 200
  });
}); 

// PATCH
app.patch("/user/raka", (req, res) => {
  res.status(200).json({
    message: "success",
    status: 200
  });
});

// DELETE
app.delete("/user/raka", (req, res) => {
  res.status(200).json({
    message: "success",
    status: 200
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});