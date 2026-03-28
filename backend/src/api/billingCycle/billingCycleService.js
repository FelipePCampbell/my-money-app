import BillingCycle from "./billingCycle.js";

export async function getAll(req, res, next) {
  try {
    const skip = Number(req.query.skip) || 0;
    const limit = Number(req.query.limit) || 0;

    const data = await BillingCycle.find().skip(skip).limit(limit);
    res.json(data);
  } catch (err) {
    next(err);
    res.status(500).json(err);
  }
}

export async function getById(req, res) {
  const data = await BillingCycle.findById(req.params.id);
  if (!data) return res.status(404).json({ error: [error] });
  res.json(data);
}

export async function create(req, res) {
  const data = await BillingCycle.create(req.body);
  res.status(201).json(data);
}

export async function update(req, res) {
  try {
    const data = await BillingCycle.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!data) return res.status(404).json({ error: "Update not found" });
    res.json(data);
  } catch (err) {
    return res.status(400).json({
      error: Object.values(err.errors || {}).map((e) => e.massage),
    });
  }
}

export async function remove(req, res) {
  const data = await BillingCycle.findByIdAndRemove(req.params.id);
  if (!data) return res.status(404).json({ error: [error] });
  res.status(204).send();
}

export function count(req, res, next) {
  BillingCycle.count((error, value) => {
    if (error) {
      res.status(500).json({ error: [error] });
    } else {
      res.json({ value });
    }
  });
}

export function summary(req, res, next) {
  BillingCycle.aggregate(
    [
      {
        $project: {
          credit: { $sum: "$credits.value" },
          debt: { $sum: "$debts.value" },
        },
      },
      {
        $group: {
          _id: null,
          credit: { $sum: "$credit" },
          debt: { $sum: "$debt" },
        },
      },
      {
        $project: { _id: 0, credit: 1, debt: 1 },
      },
    ],
    (error, result) => {
      if (error) {
        res.status(500).json({ error: [error] });
      } else {
        res.json(result[0] || { credit: 0, debt: 0 });
      }
    }
  );
}
