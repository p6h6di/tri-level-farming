"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import { Plus, Search, FileText, Sparkles, Loader2, X, Pencil, Trash2, AlertTriangle } from "lucide-react";
import { aiApi } from "@/lib/api";
import { CreateContractDialog } from "@/components/contracts/create-contract-dialog";
import { MarkdownRenderer } from "@/components/ui/markdown-renderer";

const STATUS_COLORS: Record<string, string> = {
  ACTIVE: "bg-green-100 text-green-700",
  COMPLETED: "bg-blue-100 text-blue-700",
  DRAFT: "bg-gray-100 text-gray-700",
  DISPUTED: "bg-red-100 text-red-700",
  CANCELLED: "bg-orange-100 text-orange-700",
};

const RISK_COLORS: Record<string, string> = {
  LOW: "bg-green-100 text-green-700",
  MEDIUM: "bg-yellow-100 text-yellow-700",
  HIGH: "bg-orange-100 text-orange-700",
  CRITICAL: "bg-red-100 text-red-700",
};

const INITIAL_CONTRACTS = [
  { id: "1", contractNo: "AGC-001", cropName: "Wheat", quantity: 500, unit: "qt", agreedPrice: 2350, minimumPrice: 2100, status: "ACTIVE", riskLevel: "LOW", deliveryDate: "2026-04-15", farmer: "Ramesh Kumar", buyer: "AgroCorp Ltd" },
  { id: "2", contractNo: "AGC-002", cropName: "Rice", quantity: 300, unit: "qt", agreedPrice: 2100, minimumPrice: 1900, status: "DRAFT", riskLevel: "MEDIUM", deliveryDate: "2026-05-20", farmer: "Suresh Patel", buyer: "FoodGrain Inc" },
  { id: "3", contractNo: "AGC-003", cropName: "Corn", quantity: 800, unit: "qt", agreedPrice: 1750, minimumPrice: 1500, status: "ACTIVE", riskLevel: "LOW", deliveryDate: "2026-04-30", farmer: "Lakshmi Devi", buyer: "FeedMill Co" },
  { id: "4", contractNo: "AGC-004", cropName: "Soybean", quantity: 200, unit: "qt", agreedPrice: 4200, minimumPrice: 3800, status: "DISPUTED", riskLevel: "HIGH", deliveryDate: "2026-03-31", farmer: "Mohan Singh", buyer: "OilPress Ltd" },
  { id: "5", contractNo: "AGC-005", cropName: "Cotton", quantity: 150, unit: "qt", agreedPrice: 6500, minimumPrice: 5800, status: "COMPLETED", riskLevel: "LOW", deliveryDate: "2026-02-28", farmer: "Priya Sharma", buyer: "TextileMart" },
];

type Contract = (typeof INITIAL_CONTRACTS)[number];

// ── Edit Dialog ──────────────────────────────────────────────────────────────
function EditContractDialog({
  contract,
  onSave,
  onClose,
}: {
  contract: Contract;
  onSave: (updated: Contract) => void;
  onClose: () => void;
}) {
  const [form, setForm] = useState({
    cropName: contract.cropName,
    quantity: String(contract.quantity),
    unit: contract.unit,
    agreedPrice: String(contract.agreedPrice),
    minimumPrice: String(contract.minimumPrice),
    deliveryDate: contract.deliveryDate,
    farmer: contract.farmer,
    buyer: contract.buyer,
    status: contract.status,
  });

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    onSave({
      ...contract,
      cropName: form.cropName,
      quantity: Number(form.quantity),
      unit: form.unit,
      agreedPrice: Number(form.agreedPrice),
      minimumPrice: Number(form.minimumPrice),
      deliveryDate: form.deliveryDate,
      farmer: form.farmer,
      buyer: form.buyer,
      status: form.status,
    });
  }

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>Edit Contract — {contract.contractNo}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label>Crop Name</Label>
              <Input value={form.cropName} onChange={(e) => setForm({ ...form, cropName: e.target.value })} required />
            </div>
            <div>
              <Label>Unit</Label>
              <Select value={form.unit} onValueChange={(v) => setForm({ ...form, unit: v })}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="qt">Quintal (qt)</SelectItem>
                  <SelectItem value="kg">Kilogram (kg)</SelectItem>
                  <SelectItem value="ton">Tonne</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div>
            <Label>Quantity</Label>
            <Input type="number" value={form.quantity} onChange={(e) => setForm({ ...form, quantity: e.target.value })} required />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label>Minimum Price (₹)</Label>
              <Input type="number" value={form.minimumPrice} onChange={(e) => setForm({ ...form, minimumPrice: e.target.value })} required />
            </div>
            <div>
              <Label>Agreed Price (₹)</Label>
              <Input type="number" value={form.agreedPrice} onChange={(e) => setForm({ ...form, agreedPrice: e.target.value })} required />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label>Farmer</Label>
              <Input value={form.farmer} onChange={(e) => setForm({ ...form, farmer: e.target.value })} required />
            </div>
            <div>
              <Label>Buyer</Label>
              <Input value={form.buyer} onChange={(e) => setForm({ ...form, buyer: e.target.value })} required />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label>Delivery Date</Label>
              <Input type="date" value={form.deliveryDate} onChange={(e) => setForm({ ...form, deliveryDate: e.target.value })} required />
            </div>
            <div>
              <Label>Status</Label>
              <Select value={form.status} onValueChange={(v) => setForm({ ...form, status: v })}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {["ACTIVE", "DRAFT", "COMPLETED", "DISPUTED", "CANCELLED"].map((s) => (
                    <SelectItem key={s} value={s}>{s}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="flex gap-2 justify-end pt-1">
            <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
            <Button type="submit" className="bg-green-600 hover:bg-green-700">Save Changes</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

// ── Delete Confirm Dialog ────────────────────────────────────────────────────
function DeleteConfirmDialog({
  contract,
  onConfirm,
  onClose,
}: {
  contract: Contract;
  onConfirm: () => void;
  onClose: () => void;
}) {
  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent className="max-w-sm">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-red-600">
            <AlertTriangle className="h-5 w-5" />
            Delete Contract
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <p className="text-sm text-gray-600">
            Are you sure you want to delete{" "}
            <span className="font-semibold">{contract.contractNo}</span> ({contract.cropName} —{" "}
            {contract.farmer})?
            <br />
            <span className="text-red-500">This action cannot be undone.</span>
          </p>
          <div className="flex gap-2 justify-end">
            <Button variant="outline" onClick={onClose}>Cancel</Button>
            <Button
              className="bg-red-600 hover:bg-red-700 text-white"
              onClick={onConfirm}
            >
              Delete
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

// ── AI Contract Analyzer ─────────────────────────────────────────────────────
function AIContractAnalyzer({ contract, onClose }: { contract: Contract; onClose: () => void }) {
  const [analysis, setAnalysis] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function analyze() {
    setLoading(true);
    try {
      const res = await aiApi.analyzeContract({
        crop: contract.cropName,
        quantity: contract.quantity,
        agreed_price: contract.agreedPrice,
        minimum_price: contract.minimumPrice,
        delivery_date: contract.deliveryDate,
        farmer: contract.farmer,
        buyer: contract.buyer,
        status: contract.status,
      });
      setAnalysis(
        res.data.status === "success" ? res.data.analysis : `Error: ${res.data.error}`
      );
    } catch {
      setAnalysis("Could not connect to AI service. Ensure the backend is running and GEMINI_API_KEY is set.");
    } finally {
      setLoading(false);
    }
  }

  // Run analysis on mount
  useState(() => { analyze(); });

  return (
    <Card className="border-green-200">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-base flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-green-600" />
            AI Analysis — {contract.contractNo} ({contract.cropName})
          </CardTitle>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="h-4 w-4" />
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        {loading && (
          <div className="flex items-center gap-2 py-4 text-green-600">
            <Loader2 className="h-5 w-5 animate-spin" />
            <span className="text-sm">Analyzing contract with Gemini…</span>
          </div>
        )}
        {analysis && !loading && (
          <div className="bg-gray-50 rounded-lg p-4">
            <MarkdownRenderer content={analysis} />
          </div>
        )}
      </CardContent>
    </Card>
  );
}

// ── Main Page ────────────────────────────────────────────────────────────────
export default function ContractsPage() {
  const [contracts, setContracts] = useState<Contract[]>(INITIAL_CONTRACTS);
  const [search, setSearch] = useState("");
  const [showCreate, setShowCreate] = useState(false);
  const [editingContract, setEditingContract] = useState<Contract | null>(null);
  const [deletingContract, setDeletingContract] = useState<Contract | null>(null);
  const [analyzingContract, setAnalyzingContract] = useState<Contract | null>(null);

  const filtered = contracts.filter(
    (c) =>
      c.cropName.toLowerCase().includes(search.toLowerCase()) ||
      c.farmer.toLowerCase().includes(search.toLowerCase()) ||
      c.buyer.toLowerCase().includes(search.toLowerCase()) ||
      c.contractNo.toLowerCase().includes(search.toLowerCase())
  );

  function handleSaveEdit(updated: Contract) {
    setContracts((prev) => prev.map((c) => (c.id === updated.id ? updated : c)));
    setEditingContract(null);
  }

  function handleDelete(id: string) {
    setContracts((prev) => prev.filter((c) => c.id !== id));
    setDeletingContract(null);
    if (analyzingContract?.id === id) setAnalyzingContract(null);
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Contracts</h1>
          <p className="text-gray-500 mt-1">Manage agricultural contracts and agreements</p>
        </div>
        <Button onClick={() => setShowCreate(true)} className="bg-green-600 hover:bg-green-700">
          <Plus className="h-4 w-4 mr-2" /> New Contract
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Total", value: contracts.length, color: "text-gray-900" },
          { label: "Active", value: contracts.filter((c) => c.status === "ACTIVE").length, color: "text-green-600" },
          { label: "Draft", value: contracts.filter((c) => c.status === "DRAFT").length, color: "text-gray-600" },
          { label: "Disputed", value: contracts.filter((c) => c.status === "DISPUTED").length, color: "text-red-600" },
        ].map((s) => (
          <Card key={s.label}>
            <CardContent className="p-4 text-center">
              <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
              <p className="text-sm text-gray-500">{s.label}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-3">
            <FileText className="h-5 w-5 text-gray-600" />
            <CardTitle className="text-base">All Contracts</CardTitle>
            <div className="ml-auto flex items-center gap-2">
              <Search className="h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-48 h-8 text-sm"
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Contract No</TableHead>
                <TableHead>Crop</TableHead>
                <TableHead>Quantity</TableHead>
                <TableHead>Min Price</TableHead>
                <TableHead>Agreed Price</TableHead>
                <TableHead>Farmer</TableHead>
                <TableHead>Buyer</TableHead>
                <TableHead>Delivery</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Risk</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((contract) => (
                <TableRow key={contract.id}>
                  <TableCell className="font-mono text-sm">{contract.contractNo}</TableCell>
                  <TableCell className="font-medium">{contract.cropName}</TableCell>
                  <TableCell>{contract.quantity} {contract.unit}</TableCell>
                  <TableCell>₹{contract.minimumPrice.toLocaleString()}</TableCell>
                  <TableCell className="font-semibold text-green-700">₹{contract.agreedPrice.toLocaleString()}</TableCell>
                  <TableCell>{contract.farmer}</TableCell>
                  <TableCell>{contract.buyer}</TableCell>
                  <TableCell>{new Date(contract.deliveryDate).toLocaleDateString("en-IN")}</TableCell>
                  <TableCell>
                    <Badge className={STATUS_COLORS[contract.status]}>{contract.status}</Badge>
                  </TableCell>
                  <TableCell>
                    <Badge className={RISK_COLORS[contract.riskLevel]}>{contract.riskLevel}</Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-0.5">
                      {/* Edit */}
                      <Button
                        variant="ghost"
                        size="icon"
                        title="Edit"
                        onClick={() => setEditingContract(contract)}
                        className="text-gray-500 hover:text-blue-600 hover:bg-blue-50"
                      >
                        <Pencil className="h-4 w-4" />
                      </Button>
                      {/* Delete */}
                      <Button
                        variant="ghost"
                        size="icon"
                        title="Delete"
                        onClick={() => setDeletingContract(contract)}
                        className="text-gray-500 hover:text-red-600 hover:bg-red-50"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                      {/* AI Analysis */}
                      <Button
                        variant="ghost"
                        size="icon"
                        title="AI Analysis"
                        onClick={() => setAnalyzingContract(analyzingContract?.id === contract.id ? null : contract)}
                        className="text-green-600 hover:text-green-700 hover:bg-green-50"
                      >
                        <Sparkles className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* AI Analyzer Panel */}
      {analyzingContract && (
        <AIContractAnalyzer
          contract={analyzingContract}
          onClose={() => setAnalyzingContract(null)}
        />
      )}

      {/* Dialogs */}
      {editingContract && (
        <EditContractDialog
          contract={editingContract}
          onSave={handleSaveEdit}
          onClose={() => setEditingContract(null)}
        />
      )}

      {deletingContract && (
        <DeleteConfirmDialog
          contract={deletingContract}
          onConfirm={() => handleDelete(deletingContract.id)}
          onClose={() => setDeletingContract(null)}
        />
      )}

      <CreateContractDialog open={showCreate} onClose={() => setShowCreate(false)} />
    </div>
  );
}
