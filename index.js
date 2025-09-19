const express = require("express");
require("dotenv").config();
const cors = require("cors");
const PORT = process.env.BACKEND_PORT || 8082;
const app = express();
app.use(cors());
app.use(express.json());

// app.use("/invoices", express.static(uploadDir));


app.listen(PORT, () => {
    console.log(`Scott Luscombe listening on port ${PORT}`);
});
