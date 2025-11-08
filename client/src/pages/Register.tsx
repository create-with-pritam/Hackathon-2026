import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import SuccessModal from "@/components/SuccessModal";
import { Upload, Info } from "lucide-react";

const registerSchema = z.object({
  teamName: z.string().min(3, "Team name must be at least 3 characters"),
  leaderName: z.string().min(2, "Leader name must be at least 2 characters"),
  leaderEmail: z.string().email("Invalid email address"),
  leaderPhone: z.string().regex(/^\d{10}$/, "Phone number must be 10 digits"),
  category: z.enum(["UG", "PG", "PhD"], { required_error: "Please select a category" }),
  member1Name: z.string().optional(),
  member2Name: z.string().optional(),
  paymentProof: z.string().optional(),
});

type RegisterFormData = z.infer<typeof registerSchema>;

export default function Register() {
  const [showSuccess, setShowSuccess] = useState(false);
  const [registrationId, setRegistrationId] = useState("");
  const [fileName, setFileName] = useState("");
  const { toast } = useToast();

  const form = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      teamName: "",
      leaderName: "",
      leaderEmail: "",
      leaderPhone: "",
      category: undefined,
      member1Name: "",
      member2Name: "",
      paymentProof: "",
    },
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFileName(file.name);
      form.setValue("paymentProof", file.name);
    }
  };

  const onSubmit = (data: RegisterFormData) => {
    const regId = `HACK2026-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;
    
    const registrations = JSON.parse(localStorage.getItem("registrations") || "[]");
    const newRegistration = {
      id: regId,
      ...data,
      submittedAt: new Date().toISOString(),
      shortlisted: false,
    };
    registrations.push(newRegistration);
    localStorage.setItem("registrations", JSON.stringify(registrations));
    
    setRegistrationId(regId);
    setShowSuccess(true);
    
    toast({
      title: "Registration Successful!",
      description: `Your registration ID is ${regId}`,
    });
    
    form.reset();
    setFileName("");
  };

  return (
    <div className="flex flex-col min-h-screen">
      <section className="py-16 md:py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Team Registration</h1>
            <p className="text-lg text-muted-foreground">
              Register your team for Hackathon 2026. Deadline: December 30, 2025
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <Card className="mb-8 border-primary/20 bg-primary/5">
            <CardHeader>
              <div className="flex items-start gap-3">
                <Info className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <CardTitle className="text-lg">Registration Fee: ₹2,000 per team</CardTitle>
                  <CardDescription className="mt-2">
                    Please deposit the registration fee to the following account before submitting the form:
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-1 text-sm">
              <p><span className="font-medium">Bank:</span> State Bank of India, NIT Silchar Branch</p>
              <p><span className="font-medium">Account Number:</span> XXX (Contact organizers)</p>
              <p><span className="font-medium">Account Holder:</span> YYYY (Contact organizers)</p>
              <p><span className="font-medium">IFSC Code:</span> SBIN0007061</p>
              <p><span className="font-medium">MICR Code:</span> 788002004</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Registration Form</CardTitle>
              <CardDescription>
                Fill in the details below to register your team. All fields marked with * are required.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <FormField
                    control={form.control}
                    name="teamName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Team Name *</FormLabel>
                        <FormControl>
                          <Input placeholder="Enter your team name" {...field} data-testid="input-team-name" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="border-t pt-6">
                    <h3 className="font-semibold text-lg mb-4">Team Leader Information</h3>
                    <div className="space-y-4">
                      <FormField
                        control={form.control}
                        name="leaderName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Full Name *</FormLabel>
                            <FormControl>
                              <Input placeholder="Enter leader's full name" {...field} data-testid="input-leader-name" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <FormField
                          control={form.control}
                          name="leaderEmail"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Email *</FormLabel>
                              <FormControl>
                                <Input type="email" placeholder="leader@example.com" {...field} data-testid="input-leader-email" />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="leaderPhone"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Phone Number *</FormLabel>
                              <FormControl>
                                <Input placeholder="10-digit phone number" {...field} data-testid="input-leader-phone" />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      <FormField
                        control={form.control}
                        name="category"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Category *</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger data-testid="select-category">
                                  <SelectValue placeholder="Select your category" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="UG">Undergraduate (UG)</SelectItem>
                                <SelectItem value="PG">Postgraduate (PG)</SelectItem>
                                <SelectItem value="PhD">Doctoral (PhD)</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  </div>

                  <div className="border-t pt-6">
                    <h3 className="font-semibold text-lg mb-2">Team Members (Optional)</h3>
                    <p className="text-sm text-muted-foreground mb-4">Add up to 2 additional team members</p>
                    <div className="space-y-4">
                      <FormField
                        control={form.control}
                        name="member1Name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Member 2 Name</FormLabel>
                            <FormControl>
                              <Input placeholder="Enter member name (optional)" {...field} data-testid="input-member1-name" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="member2Name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Member 3 Name</FormLabel>
                            <FormControl>
                              <Input placeholder="Enter member name (optional)" {...field} data-testid="input-member2-name" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  </div>

                  <div className="border-t pt-6">
                    <h3 className="font-semibold text-lg mb-4">Payment Proof</h3>
                    <div className="space-y-4">
                      <div>
                        <FormLabel>Upload Payment Receipt *</FormLabel>
                        <div className="mt-2">
                          <label
                            htmlFor="file-upload"
                            className="flex items-center justify-center w-full h-32 px-4 transition bg-card border-2 border-dashed border-border rounded-lg cursor-pointer hover-elevate"
                            data-testid="upload-payment-proof"
                          >
                            <div className="text-center">
                              <Upload className="mx-auto h-8 w-8 text-muted-foreground mb-2" />
                              <p className="text-sm text-muted-foreground">
                                {fileName || "Click to upload payment proof"}
                              </p>
                            </div>
                            <input
                              id="file-upload"
                              type="file"
                              className="hidden"
                              accept="image/*,.pdf"
                              onChange={handleFileChange}
                            />
                          </label>
                        </div>
                        <FormDescription className="mt-2">
                          Upload a screenshot or PDF of your payment receipt
                        </FormDescription>
                      </div>
                    </div>
                  </div>

                  <Button type="submit" className="w-full" size="lg" data-testid="button-submit-registration">
                    Submit Registration
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>
        </div>
      </section>

      <SuccessModal
        open={showSuccess}
        onClose={() => setShowSuccess(false)}
        registrationId={registrationId}
      />
    </div>
  );
}
