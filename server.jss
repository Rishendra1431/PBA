const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static("public"));

// Doubly Linked List Node
class Node {
  constructor(url) {
    this.url = url;
    this.prev = null;
    this.next = null;
  }
}

let current = new Node("Home"); // start page

// Visit a new URL
app.post("/visit", (req, res) => {
  const url = req.body.url;
  if (!url) return res.status(400).send("URL required");

  const newNode = new Node(url);
  newNode.prev = current;
  current.next = newNode;
  current = newNode;

  res.json({ current: current.url });
});

// Go Back
app.get("/back", (req, res) => {
  if (!current.prev)
    return res.json({ message: "No previous page!", current: current.url });

  current = current.prev;
  res.json({ current: current.url });
});

// Go Forward
app.get("/forward", (req, res) => {
  if (!current.next)
    return res.json({ message: "No next page!", cur
