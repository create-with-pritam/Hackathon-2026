import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Download, Search, CheckCircle, Clock } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface Registration {
  id: string;
  teamName: string;
  leaderName: string;
  leaderEmail: string;
  leaderPhone: string;
  category: string;
  member1Name?: string;
  member2Name?: string;
  paymentProof?: string;
  submittedAt: string;
  shortlisted: boolean;
}

export default function Submissions() {
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [filteredRegistrations, setFilteredRegistrations] = useState<Registration[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const { toast } = useToast();

  useEffect(() => {
    const stored = localStorage.getItem("registrations");
    if (stored) {
      const data = JSON.parse(stored);
      setRegistrations(data);
      setFilteredRegistrations(data);
    }
  }, []);

  useEffect(() => {
    let filtered = registrations;

    if (searchTerm) {
      filtered = filtered.filter(reg =>
        reg.teamName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        reg.leaderName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        reg.leaderEmail.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (filterStatus !== "all") {
      filtered = filtered.filter(reg =>
        filterStatus === "shortlisted" ? reg.shortlisted : !reg.shortlisted
      );
    }

    setFilteredRegistrations(filtered);
  }, [searchTerm, filterStatus, registrations]);

  const toggleShortlist = (id: string) => {
    const updated = registrations.map(reg =>
      reg.id === id ? { ...reg, shortlisted: !reg.shortlisted } : reg
    );
    setRegistrations(updated);
    localStorage.setItem("registrations", JSON.stringify(updated));
    
    toast({
      title: "Status Updated",
      description: "Registration shortlist status has been updated.",
    });
  };

  const downloadCSV = () => {
    const headers = ["Registration ID", "Team Name", "Leader Name", "Email", "Phone", "Category", "Member 2", "Member 3", "Submitted At", "Shortlisted"];
    const rows = filteredRegistrations.map(reg => [
      reg.id,
      reg.teamName,
      reg.leaderName,
      reg.leaderEmail,
      reg.leaderPhone,
      reg.category,
      reg.member1Name || "",
      reg.member2Name || "",
      new Date(reg.submittedAt).toLocaleString(),
      reg.shortlisted ? "Yes" : "No"
    ]);

    const csvContent = [
      headers.join(","),
      ...rows.map(row => row.map(cell => `"${cell}"`).join(","))
    ].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `hackathon-2026-registrations-${new Date().toISOString().split("T")[0]}.csv`;
    a.click();
    
    toast({
      title: "CSV Downloaded",
      description: `Downloaded ${filteredRegistrations.length} registrations`,
    });
  };

  return (
    <div className="flex flex-col min-h-screen">
      <section className="py-16 md:py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div>
                <h1 className="text-4xl md:text-5xl font-bold mb-2">Submissions Dashboard</h1>
                <p className="text-muted-foreground">
                  Manage and review team registrations
                </p>
              </div>
              <div className="text-right">
                <p className="text-3xl font-bold text-primary">{registrations.length}</p>
                <p className="text-sm text-muted-foreground">Total Registrations</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Filters & Search</CardTitle>
              <CardDescription>Search and filter registrations</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search by team name, leader name, or email..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-9"
                    data-testid="input-search"
                  />
                </div>
                <Select value={filterStatus} onValueChange={setFilterStatus}>
                  <SelectTrigger className="w-full sm:w-48" data-testid="select-filter">
                    <SelectValue placeholder="Filter by status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Registrations</SelectItem>
                    <SelectItem value="shortlisted">Shortlisted</SelectItem>
                    <SelectItem value="pending">Pending Review</SelectItem>
                  </SelectContent>
                </Select>
                <Button onClick={downloadCSV} variant="outline" data-testid="button-download-csv">
                  <Download className="mr-2 h-4 w-4" />
                  Download CSV
                </Button>
              </div>
            </CardContent>
          </Card>

          {filteredRegistrations.length === 0 ? (
            <Card>
              <CardContent className="py-12 text-center">
                <Clock className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">No registrations found</p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-4">
              {filteredRegistrations.map((reg) => (
                <Card key={reg.id} className="hover-elevate">
                  <CardHeader>
                    <div className="flex items-start justify-between gap-4 flex-wrap">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <CardTitle className="text-xl">{reg.teamName}</CardTitle>
                          {reg.shortlisted && (
                            <Badge variant="default" className="gap-1">
                              <CheckCircle className="h-3 w-3" />
                              Shortlisted
                            </Badge>
                          )}
                        </div>
                        <CardDescription>
                          Registration ID: <span className="font-mono" data-testid={`text-reg-id-${reg.id}`}>{reg.id}</span>
                        </CardDescription>
                      </div>
                      <Button
                        onClick={() => toggleShortlist(reg.id)}
                        variant={reg.shortlisted ? "outline" : "default"}
                        size="sm"
                        data-testid={`button-shortlist-${reg.id}`}
                      >
                        {reg.shortlisted ? "Remove from Shortlist" : "Mark as Shortlisted"}
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
                      <div>
                        <p className="text-muted-foreground mb-1">Team Leader</p>
                        <p className="font-medium">{reg.leaderName}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground mb-1">Email</p>
                        <p className="font-medium">{reg.leaderEmail}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground mb-1">Phone</p>
                        <p className="font-medium">{reg.leaderPhone}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground mb-1">Category</p>
                        <Badge variant="outline">{reg.category}</Badge>
                      </div>
                      <div>
                        <p className="text-muted-foreground mb-1">Team Size</p>
                        <p className="font-medium">
                          {1 + (reg.member1Name ? 1 : 0) + (reg.member2Name ? 1 : 0)} member(s)
                        </p>
                      </div>
                      <div>
                        <p className="text-muted-foreground mb-1">Submitted</p>
                        <p className="font-medium">
                          {new Date(reg.submittedAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    {(reg.member1Name || reg.member2Name) && (
                      <div className="mt-4 pt-4 border-t">
                        <p className="text-sm text-muted-foreground mb-2">Team Members:</p>
                        <div className="flex gap-2 flex-wrap">
                          {reg.member1Name && <Badge variant="secondary">{reg.member1Name}</Badge>}
                          {reg.member2Name && <Badge variant="secondary">{reg.member2Name}</Badge>}
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
