Js
const express = require("express");
const bodyParser = require("body-parser");

const app = express();
app.use(bodyParser.json());

app.post("/webhook", (req, res) => {
  const params = req.body.queryResult.parameters;
  const goal = params.diet_goal;

  let plan = "";

  if (goal === "weight loss") {
    plan = `
Breakfast: Oats with fruits
Lunch: Rice, dal, vegetables
Dinner: Soup and salad
    `;
  } else if (goal === "weight gain") {
    plan = `
Breakfast: Eggs and bread
Lunch: Rice, chicken, vegetables
Dinner: Paneer or chicken
    `;
  } else {
    plan = `
Breakfast: Balanced meal
Lunch: Balanced meal
Dinner: Light meal
    `;
  }

  res.json({
    fulfillmentText: `Here is your ${goal} diet plan:\n${plan}`
  });
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
