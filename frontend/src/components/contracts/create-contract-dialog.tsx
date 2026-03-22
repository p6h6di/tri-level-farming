"use client";

import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

interface Props {
  open: boolean;
  onClose: () => void;
}

export function CreateContractDialog({ open, onClose }: Props) {
  const [form, setForm] = useState({
    cropName: "", quantity: "", unit: "qt",
    minimumPrice: "", agreedPrice: "",
    deliveryDate: "", deliveryLocation: "",
    terms: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Creating contract:", form);
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>Create New Contract</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label>Crop Name</Label>
              <Input value={form.cropName} onChange={e => setForm({...form, cropName: e.target.value})} placeholder="e.g. Wheat" required />
            </div>
            <div>
              <Label>Unit</Label>
              <Select value={form.unit} onValueChange={(v) => setForm({...form, unit: v ?? form.unit})}>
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
            <Input type="number" value={form.quantity} onChange={e => setForm({...form, quantity: e.target.value})} placeholder="500" required />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label>Minimum Price (₹)</Label>
              <Input type="number" value={form.minimumPrice} onChange={e => setForm({...form, minimumPrice: e.target.value})} placeholder="2100" required />
            </div>
            <div>
              <Label>Agreed Price (₹)</Label>
              <Input type="number" value={form.agreedPrice} onChange={e => setForm({...form, agreedPrice: e.target.value})} placeholder="2350" required />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label>Delivery Date</Label>
              <Input type="date" value={form.deliveryDate} onChange={e => setForm({...form, deliveryDate: e.target.value})} required />
            </div>
            <div>
              <Label>Delivery Location</Label>
              <Input value={form.deliveryLocation} onChange={e => setForm({...form, deliveryLocation: e.target.value})} placeholder="Mandi, City" required />
            </div>
          </div>
          <div>
            <Label>Terms & Conditions</Label>
            <Textarea value={form.terms} onChange={e => setForm({...form, terms: e.target.value})} placeholder="Contract terms..." rows={3} />
          </div>
          <div className="flex gap-2 justify-end">
            <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
            <Button type="submit" className="bg-green-600 hover:bg-green-700">Create Contract</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
