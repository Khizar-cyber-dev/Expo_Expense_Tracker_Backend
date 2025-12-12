import { Router } from "express";
import { addTransaction, deleteTransaction, getSummaryByUserId, getTransactionsByUserId } from "../controller/transactionController.js";

const router = Router();

router.get("/:userId", getTransactionsByUserId);
router.post("/add", addTransaction);
router.delete("/:id", deleteTransaction);
router.get("/summary/:userId", getSummaryByUserId);

export default router;