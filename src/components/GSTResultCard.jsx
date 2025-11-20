import * as Dialog from "@radix-ui/react-dialog";
import Button from "./ui/Button";
import Card from "./ui/Card";

export default function GSTResultCard({ data, open, onClose }) {
  // Safely extract GST data
  const gst = data?.raw?.data;

  if (!gst) return null;

  return (
    <Dialog.Root open={open} onOpenChange={onClose}>
      <Dialog.Portal>
    
        <Dialog.Overlay className="fixed inset-0 bg-black/40 backdrop-blur-sm animate-fadeIn" />

 
        <Dialog.Content
          className="
            fixed top-1/2 left-1/2 w-[520px]
            -translate-x-1/2 -translate-y-1/2 
            animate-scaleIn
          "
        >
          <Card className="p-6 shadow-xl rounded-xl bg-white">
           
            <Dialog.Title className="text-2xl font-bold mb-4 text-blue-700">
              GST Details — {gst.tradeNam || gst.lgnm || "Unknown Business"}
            </Dialog.Title>

  
            <div className="space-y-3 text-sm text-gray-700">
              <Row label="Legal Name" value={gst.lgnm} />
              <Row label="GSTIN" value={gst.gstin} />
              <Row label="Status" value={gst.sts} />
              <Row label="Business Type" value={gst.ctb} />
              <Row label="Registration Date" value={gst.rgdt} />
              <Row label="Last Updated" value={gst.lstupdt} />
              <Row
                label="Nature of Business"
                value={gst.pradr?.ntr || gst.nba?.join(", ")}
              />
            </div>

       
            <div className="mt-5 bg-blue-50 p-4 rounded-lg border border-blue-200">
              <h3 className="font-semibold text-blue-700 mb-2 text-sm">
                Address
              </h3>
              <p className="text-sm text-gray-700 leading-relaxed">
                {gst.pradr?.addr?.bnm && `${gst.pradr.addr.bnm}, `}
                {gst.pradr?.addr?.loc && `${gst.pradr.addr.loc}, `}
                {gst.pradr?.addr?.dst && `${gst.pradr.addr.dst}, `}
                {gst.pradr?.addr?.stcd && `(${gst.pradr.addr.stcd}) `}
                {gst.pradr?.addr?.pncd && `- ${gst.pradr.addr.pncd}`}
              </p>
            </div>

       
            <div className="mt-6 text-right">
              <Button variant="outline" onClick={() => onClose(false)}>
                Close
              </Button>
            </div>
          </Card>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}


function Row({ label, value }) {
  if (!value) return null;

  return (
    <p>
      <b className="text-gray-900">{label}:</b>{" "}
      <span className="text-gray-700">{value}</span>
    </p>
  );
}
