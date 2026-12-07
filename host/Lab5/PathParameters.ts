import {type Express, type Request, type Response} from "express";

export default function PathParameters(app: Express) {
  const add = (req: Request, res: Response) => {
    const { a, b } = req.params;
    if (typeof a !== "string" || typeof b !== "string") {
      res.send("Invalid query parameters"); return;
    }
    const sum = parseInt(a) + parseInt(b);
    res.send(sum.toString());
  };
  app.get("/lab5/add/:a/:b", add);

  const subtract = (req, res) => {
    const { a, b } = req.params;
    res.send((parseInt(a) - parseInt(b)).toString());
  };
  app.get("/lab5/subtract/:a/:b", subtract);

  const multiply = (req, res) => {
    const { a, b } = req.params;
    res.send((parseInt(a) * parseInt(b)).toString());
  };
  app.get("/lab5/multiply/:a/:b", multiply);

  const divide = (req, res) => {
    const { a, b } = req.params;
    res.send(String(parseInt(a) / parseInt(b)));
  };
  app.get("/lab5/divide/:a/:b", divide);
}