import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { CheckCircle2 } from "lucide-react";
import { Link } from "wouter";

interface SuccessModalProps {
  open: boolean;
  onClose: () => void;
  registrationId?: string;
}

export default function SuccessModal({ open, onClose, registrationId }: SuccessModalProps) {
  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md" data-testid="modal-success">
        <DialogHeader>
          <div className="mx-auto mb-4">
            <CheckCircle2 className="h-16 w-16 text-green-500" />
          </div>
          <DialogTitle className="text-center text-2xl">Registration Successful!</DialogTitle>
          <DialogDescription className="text-center space-y-4 pt-4">
            <p>Your team has been successfully registered for Hackathon 2026.</p>
            {registrationId && (
              <div className="bg-muted rounded-lg p-4">
                <p className="text-sm font-medium text-foreground">Registration ID</p>
                <p className="text-lg font-mono font-bold text-primary" data-testid="text-registration-id">{registrationId}</p>
              </div>
            )}
            <p className="text-sm">
              You will receive a confirmation email with further details. Please check your spam folder if you don't see it in your inbox.
            </p>
          </DialogDescription>
        </DialogHeader>
        <div className="flex flex-col gap-2 mt-4">
          <Link href="/" data-testid="button-back-home">
            <Button className="w-full" onClick={onClose}>
              Back to Home
            </Button>
          </Link>
          <Button variant="outline" onClick={onClose} data-testid="button-close">
            Close
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
