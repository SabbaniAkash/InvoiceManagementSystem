import express from "express";
import {
  createInvoice,
  getInvoices,
  getInvoicesByUser,
  getInvoiceById,
  updateInvoice,
  deleteInvoice
} from "../Controllers/invoiceController.js";

const router = express.Router();

// CREATE
router.post("/", createInvoice);

// GET invoices by user
router.get("/user/:userId", getInvoicesByUser);

// GET single invoice by id (🔥 REQUIRED FOR EDIT)
router.get("/:id", getInvoiceById);

// GET all invoices (optional, keep it)
router.get("/", getInvoices);

// UPDATE
router.put("/:id", updateInvoice);

// DELETE
router.delete("/:id", deleteInvoice);

export default router;
