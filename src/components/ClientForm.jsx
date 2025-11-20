import React from "react";
import Input from "../components/ui/Input";
import Label from "../components/ui/Label";

export default function ClientForm({ form, onChange }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">


      <div>
        <Label>Business Name *</Label>
        <Input
          required
          name="businessName"
          value={form.businessName || ""}
          onChange={onChange}
          placeholder="Enter business name"
        />
      </div>


      <div>
        <Label>Business Entity</Label>
        <Input
          name="businessEntity"
          value={form.businessEntity || ""}
          onChange={onChange}
          placeholder="Proprietorship / Partnership / Pvt Ltd"
        />
      </div>

   
      <div>
        <Label>Contact Name</Label>
        <Input
          name="contactName"
          value={form.contactName || ""}
          onChange={onChange}
          placeholder="Contact person name"
        />
      </div>

      <div>
        <Label>Contact Number</Label>
        <Input
          name="contactNumber"
          value={form.contactNumber || ""}
          onChange={onChange}
          placeholder="9876543210"
        />
      </div>

      <div>
        <Label>Email</Label>
        <Input
          name="email"
          type="email"
          value={form.email || ""}
          onChange={onChange}
          placeholder="business@example.com"
        />
      </div>


      <div>
        <Label>Client ID *</Label>
        <Input
          name="clientId"
          required
          value={form.clientId || ""}
          onChange={onChange}
          placeholder="Unique client ID"
        />
      </div>


      <div>
        <Label>Currency</Label>
        <Input
          name="currency"
          value={form.currency || ""}
          onChange={onChange}
          placeholder="INR, USD, EUR"
        />
      </div>


      <div>
        <Label>Place of Supply</Label>
        <Input
          name="placeOfSupply"
          value={form.placeOfSupply || ""}
          onChange={onChange}
          placeholder="Tamil Nadu, Maharashtra..."
        />
      </div>

  =
      <div className="col-span-1 md:col-span-2">
        <Label>Address</Label>
        <textarea
          name="address"
          value={form.address || ""}
          onChange={onChange}
          placeholder="Full registered address"
          className="w-full px-3 py-2 rounded-md border border-gray-300 bg-white/90 focus:bg-white shadow-sm focus:ring-2 focus:ring-blue-300 outline-none transition-all min-h-[90px]"
        />
      </div>


      <div>
        <Label>City</Label>
        <Input
          name="city"
          value={form.city || ""}
          onChange={onChange}
          placeholder="City"
        />
      </div>

      <div>
        <Label>State</Label>
        <Input
          name="state"
          value={form.state || ""}
          onChange={onChange}
          placeholder="State"
        />
      </div>

 
      <div>
        <Label>Pincode</Label>
        <Input
          name="pincode"
          value={form.pincode || ""}
          onChange={onChange}
          placeholder="600001"
        />
      </div>

      <div className="col-span-1 md:col-span-2">
        <Label>GSTIN</Label>
        <div className="flex gap-3">
          <Input
            name="gstin"
            value={form.gstin || ""}
            onChange={onChange}
            placeholder="Enter GSTIN"
          />
        </div>
      </div>

    </div>
  );
}
