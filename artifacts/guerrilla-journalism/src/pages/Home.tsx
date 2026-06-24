import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Link } from "wouter";
import { Lock, FileText, Download, Shield, ChevronRight, AlertTriangle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  FormDescription,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";

export default function Home() {
  const { toast } = useToast();

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const subscribeSchema = z.object({
    email: z.string().email({ message: "Invalid email address." }),
  });

  const subscribeForm = useForm<z.infer<typeof subscribeSchema>>({
    resolver: zodResolver(subscribeSchema),
    defaultValues: {
      email: "",
    },
  });

  async function onSubscribeSubmit(values: z.infer<typeof subscribeSchema>) {
    try {
      const res = await fetch("https://omniversal.vip/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (res.ok) {
        toast({
          title: "Subscription Confirmed",
          description: "You're on the list. Stay safe.",
        });
        subscribeForm.reset();
      } else {
        throw new Error();
      }
    } catch (e) {
      toast({
        title: "Error",
        description: "Subscription failed. Try again.",
        variant: "destructive",
      });
    }
  }

  const tipSchema = z.object({
    title: z.string().min(2, { message: "Title is required." }),
    category: z.string().min(1, { message: "Category is required." }),
    message: z.string().min(10, { message: "Message must be at least 10 characters." }),
    anonymous: z.boolean().default(true),
    name: z.string().optional(),
    email: z.string().email().optional().or(z.literal('')),
  });

  const tipForm = useForm<z.infer<typeof tipSchema>>({
    resolver: zodResolver(tipSchema),
    defaultValues: {
      title: "",
      category: "",
      message: "",
      anonymous: true,
      name: "",
      email: "",
    },
  });

  const isAnonymous = tipForm.watch("anonymous");

  async function onTipSubmit(values: z.infer<typeof tipSchema>) {
    try {
      const res = await fetch("https://omniversal.vip/api/tip", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (res.ok) {
        toast({
          title: "Tip Received",
          description: "Your tip has been received and encrypted. We'll investigate.",
        });
        tipForm.reset();
      } else {
        throw new Error();
      }
    } catch (e) {
      toast({
        title: "Error",
        description: "Submission failed. Please try again.",
        variant: "destructive",
      });
    }
  }

  const handleDownload = (e: React.MouseEvent) => {
    e.preventDefault();
    toast({
      title: "Download Initiated",
      description: "Encrypted file transfer started.",
    });
  };

  const tickerItems = [
    "EXCLUSIVE: Pentagon contractor awarded $4.2B contract despite fraud indictment",
    "LEAKED: Internal DHS memo reveals surveillance program targeting journalists",
    "WHISTLEBLOWER: Former FDA official alleges suppressed vaccine safety data",
    "COURT DOCS: Unsealed filings reveal offshore accounts tied to Senate Banking Committee chair"
  ];

  const articles = [
    { title: "Shell Game: How a Network of Nonprofits Funneled $180M to Defense Lobbyists", category: "FINANCE", author: "Sarah Okafor", date: "Jun 22, 2026", excerpt: "An investigation into dark money networks reveals a labyrinth of tax-exempt organizations effectively acting as a slush fund for defense contractors." },
    { title: "The Judge Who Never Recused: 23 Cases, 8 Donors, Zero Disclosures", category: "JUDICIARY", author: "David Park", date: "Jun 20, 2026", excerpt: "Federal court records combined with campaign finance data show a disturbing pattern of judicial conflicts of interest at the highest levels." },
    { title: "Contamination Cover-Up: EPA Records Show Agency Suppressed Flint-Level Water Crisis in Three Cities", category: "ENVIRONMENT", author: "Aisha Mwangi", date: "Jun 18, 2026", excerpt: "Internal agency emails confirm that top officials were aware of toxic lead levels in municipal water supplies but ordered regional directors to remain silent." },
    { title: "Ghost Employees: City Hall Has Been Paying Salaries to Non-Existent Workers for Seven Years", category: "LOCAL CORRUPTION", author: "Tom Bridges", date: "Jun 15, 2026", excerpt: "Payroll audits leaked to GuerrillaJournalism expose a massive embezzlement scheme orchestrated by key figures in the mayor's administration." },
    { title: "Detention Center Deaths: 14 Fatalities, Zero Investigations, One Private Contractor", category: "IMMIGRATION", author: "Priya Nair", date: "Jun 12, 2026", excerpt: "A private prison operator with deep political ties has managed to evade federal oversight despite a spike in unexplained detainee deaths." },
    { title: "The Algorithm That Decides Your Credit Score Has Never Been Audited", category: "TECH", author: "Rafael Montoya", date: "Jun 10, 2026", excerpt: "Proprietary credit-scoring models used by major financial institutions contain fundamental biases, according to a whistleblower who helped build them." }
  ];

  const documents = [
    { name: "DHS Internal Memo — Journalist Targeting Protocol (2024)", class: "LEAKED", format: "PDF" },
    { name: "Pentagon Contractor Fraud Investigation — Full Deposition (2023)", class: "CONFIDENTIAL", format: "PDF" },
    { name: "EPA Internal Suppression Directive — Clean Water Act (2024)", class: "RESTRICTED", format: "PDF" },
    { name: "Senate Banking Comm. — Offshore Account Transaction Logs (2022)", class: "LEAKED", format: "XLSX" },
    { name: "FDA Vaccine Adverse Event Internal Analysis (2023)", class: "CONFIDENTIAL", format: "PDF" },
    { name: "ICE Detention Mortality Report — Full Unredacted (2024)", class: "LEAKED", format: "PDF" }
  ];

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary selection:text-white">
      {/* 1. Sticky Navigation Bar */}
      <nav className="sticky top-0 z-50 w-full border-b border-border/50 bg-background/80 backdrop-blur-md">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <a href="#" onClick={(e) => handleScroll(e, "hero")} className="font-serif font-bold text-xl md:text-2xl text-secondary tracking-wider" data-testid="link-home">
              GUERRILLA JOURNALISM
            </a>
            <div className="hidden md:flex items-center gap-2 px-3 py-1 rounded bg-black/40 border border-border">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
              <span className="font-mono text-xs text-green-500 font-bold tracking-widest">LIVE</span>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-6 font-mono text-sm">
            <a href="#investigations" onClick={(e) => handleScroll(e, "investigations")} className="text-muted-foreground hover:text-primary transition-colors uppercase tracking-widest" data-testid="link-investigations">Breaking News</a>
            <a href="#documents" onClick={(e) => handleScroll(e, "documents")} className="text-muted-foreground hover:text-primary transition-colors uppercase tracking-widest" data-testid="link-documents">Documents</a>
            <a href="#tips" onClick={(e) => handleScroll(e, "tips")} className="text-muted-foreground hover:text-primary transition-colors uppercase tracking-widest" data-testid="link-tips">Tips</a>
            <a href="#subscribe" onClick={(e) => handleScroll(e, "subscribe")} className="text-secondary hover:text-white transition-colors uppercase tracking-widest font-bold" data-testid="link-subscribe">Subscribe</a>
          </div>
        </div>
      </nav>

      {/* 2. Breaking News Ticker */}
      <div className="w-full bg-black border-b border-primary/30 flex items-center overflow-hidden h-10 relative">
        <div className="absolute left-0 top-0 bottom-0 z-10 bg-black flex items-center px-4 border-r border-primary/30">
          <span className="font-mono text-xs font-bold text-primary tracking-widest flex items-center gap-2">
            <AlertTriangle className="w-3 h-3" /> BREAKING
          </span>
        </div>
        <div className="flex-1 overflow-hidden ml-32 ticker-content">
          <div className="flex whitespace-nowrap animate-ticker w-max">
            {/* Duplicate for infinite effect */}
            {[...tickerItems, ...tickerItems].map((item, idx) => (
              <div key={idx} className="flex items-center">
                <span className="font-mono text-xs text-muted-foreground px-4">{item}</span>
                <div className="w-1.5 h-1.5 rotate-45 bg-primary mx-4"></div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <main>
        {/* 3. Hero Section */}
        <section id="hero" className="w-full border-b border-border relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 to-black pointer-events-none z-0"></div>
          {/* Abstract dark background element */}
          <div className="absolute top-0 right-0 w-2/3 h-full bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-background to-background z-[-1]"></div>
          
          <div className="container mx-auto px-4 py-16 md:py-24 relative z-10">
            <div className="max-w-4xl">
              <Badge className="bg-primary hover:bg-primary/80 text-white font-mono rounded-none mb-6 text-xs tracking-widest px-3 py-1">
                INVESTIGATION
              </Badge>
              <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl font-black leading-tight text-white mb-6 uppercase tracking-tight">
                THE SURVEILLANCE MACHINE: How Silicon Valley Contractors Built a Covert Domestic Spy Network for DHS
              </h1>
              <div className="flex flex-wrap items-center gap-4 font-mono text-sm text-muted-foreground mb-8 border-l-2 border-primary pl-4">
                <span className="text-white">By Marcus Chen & Elena Vasquez</span>
                <span>|</span>
                <span>Investigative Unit</span>
                <span>|</span>
                <span className="text-secondary">June 24, 2026</span>
              </div>
              <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-3xl leading-relaxed border-l border-border pl-6 py-2">
                A trove of 14,000 internal documents obtained by GuerrillaJournalism reveals a contractor network that covertly aggregated location data, social media activity, and financial records on approximately 2.3 million Americans without warrants or oversight...
              </p>
              <Button className="bg-secondary hover:bg-secondary/80 text-background font-bold font-mono tracking-widest uppercase rounded-none px-8 py-6 text-sm group" data-testid="button-read-hero">
                Read Investigation <ChevronRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </div>
        </section>

        {/* 4. Article Grid */}
        <section id="investigations" className="w-full py-20 bg-background border-b border-border">
          <div className="container mx-auto px-4">
            <div className="flex items-end justify-between mb-12 border-b border-border pb-4">
              <h2 className="font-serif text-3xl md:text-4xl font-bold uppercase tracking-tight">Latest Investigations</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {articles.map((article, i) => (
                <div key={i} className="group flex flex-col h-full bg-card border border-border p-6 hover:border-border transition-colors relative overflow-hidden">
                  <div className="absolute bottom-0 left-0 w-full h-1 bg-primary transform translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                  
                  <Badge variant="outline" className="w-fit font-mono text-[10px] tracking-widest text-primary border-primary/30 rounded-none mb-4">
                    {article.category}
                  </Badge>
                  <h3 className="font-serif text-xl font-bold mb-3 group-hover:text-secondary transition-colors leading-snug">
                    {article.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-6 flex-grow line-clamp-3">
                    {article.excerpt}
                  </p>
                  <div className="font-mono text-xs text-muted-foreground flex items-center justify-between mt-auto pt-4 border-t border-border/50">
                    <span className="uppercase text-gray-400">By {article.author}</span>
                    <span>{article.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Document Repository Section */}
        <section id="documents" className="w-full py-20 bg-black border-b border-border relative">
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>
          <div className="container mx-auto px-4 relative z-10">
            <div className="flex items-center gap-4 mb-12 border-b border-border pb-4">
              <Lock className="w-8 h-8 text-secondary" />
              <h2 className="font-serif text-3xl md:text-4xl font-bold uppercase tracking-tight text-white">Classified Documents</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {documents.map((doc, i) => (
                <div key={i} className="bg-card border border-border p-5 flex flex-col">
                  <div className="flex justify-between items-start mb-4">
                    <FileText className="w-6 h-6 text-muted-foreground" />
                    <Badge className={`font-mono text-[10px] rounded-none tracking-widest uppercase ${
                      doc.class === 'LEAKED' ? 'bg-primary text-white hover:bg-primary' : 
                      doc.class === 'RESTRICTED' ? 'bg-yellow-600 text-white hover:bg-yellow-600' : 
                      'bg-muted text-muted-foreground hover:bg-muted'
                    }`}>
                      {doc.class}
                    </Badge>
                  </div>
                  <h4 className="font-serif font-bold text-lg mb-4 flex-grow leading-tight">{doc.name}</h4>
                  <div className="flex items-center justify-between pt-4 border-t border-border mt-auto">
                    <span className="font-mono text-xs text-muted-foreground">{doc.format}</span>
                    <Button variant="outline" size="sm" onClick={handleDownload} className="font-mono text-xs uppercase tracking-widest rounded-none border-border hover:bg-white hover:text-black transition-colors" data-testid={`button-download-${i}`}>
                      <Download className="w-3 h-3 mr-2" /> Download
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-2 border-b border-border">
          {/* 6. Newsletter Subscription Form */}
          <section id="subscribe" className="p-12 lg:p-20 bg-background border-r border-border flex flex-col justify-center">
            <div className="max-w-md w-full mx-auto">
              <h2 className="font-serif text-3xl font-bold uppercase tracking-tight mb-4">Stay Informed</h2>
              <p className="text-muted-foreground mb-8">
                Subscribe to our secure, encrypted mailing list. We will never share, sell, or compromise your contact information.
              </p>
              
              <Form {...subscribeForm}>
                <form onSubmit={subscribeForm.handleSubmit(onSubscribeSubmit)} className="space-y-4">
                  <FormField
                    control={subscribeForm.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormControl>
                          <Input 
                            placeholder="EMAIL ADDRESS" 
                            {...field} 
                            className="bg-card border-border font-mono rounded-none h-12 text-sm focus-visible:ring-primary uppercase placeholder:text-muted-foreground"
                            data-testid="input-subscribe-email"
                          />
                        </FormControl>
                        <FormMessage className="font-mono text-xs text-primary" />
                      </FormItem>
                    )}
                  />
                  <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-white font-mono font-bold tracking-widest uppercase rounded-none h-12" data-testid="button-submit-subscribe">
                    Subscribe Securely
                  </Button>
                </form>
              </Form>
            </div>
          </section>

          {/* 7. Secure Tip Submission Form */}
          <section id="tips" className="p-12 lg:p-20 bg-card flex flex-col justify-center">
            <div className="max-w-md w-full mx-auto">
              <div className="flex items-center gap-3 mb-4">
                <Shield className="w-6 h-6 text-primary" />
                <h2 className="font-serif text-3xl font-bold uppercase tracking-tight">Submit a Tip</h2>
              </div>
              <p className="text-muted-foreground mb-8 text-sm leading-relaxed">
                We protect our sources. All transmissions are encrypted end-to-end. For highly sensitive leaks, consider using Tor and our SecureDrop instance instead.
              </p>

              <Form {...tipForm}>
                <form onSubmit={tipForm.handleSubmit(onTipSubmit)} className="space-y-5">
                  <FormField
                    control={tipForm.control}
                    name="title"
                    render={({ field }) => (
                      <FormItem>
                        <FormControl>
                          <Input placeholder="SUBJECT / TITLE" {...field} className="bg-background border-border font-mono rounded-none h-10 text-sm focus-visible:ring-primary placeholder:text-muted-foreground" data-testid="input-tip-title" />
                        </FormControl>
                        <FormMessage className="font-mono text-xs text-primary" />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={tipForm.control}
                    name="category"
                    render={({ field }) => (
                      <FormItem>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger className="bg-background border-border font-mono rounded-none h-10 text-sm focus:ring-primary data-[state=open]:border-primary" data-testid="select-tip-category">
                              <SelectValue placeholder="SELECT CATEGORY" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent className="bg-background border-border rounded-none font-mono">
                            <SelectItem value="finance" className="focus:bg-card focus:text-white rounded-none">Finance</SelectItem>
                            <SelectItem value="judiciary" className="focus:bg-card focus:text-white rounded-none">Judiciary</SelectItem>
                            <SelectItem value="environment" className="focus:bg-card focus:text-white rounded-none">Environment</SelectItem>
                            <SelectItem value="local" className="focus:bg-card focus:text-white rounded-none">Local Government</SelectItem>
                            <SelectItem value="immigration" className="focus:bg-card focus:text-white rounded-none">Immigration</SelectItem>
                            <SelectItem value="technology" className="focus:bg-card focus:text-white rounded-none">Technology</SelectItem>
                            <SelectItem value="other" className="focus:bg-card focus:text-white rounded-none">Other</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage className="font-mono text-xs text-primary" />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={tipForm.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormControl>
                          <Textarea 
                            placeholder="MESSAGE / DETAILS" 
                            className="resize-none bg-background border-border font-mono rounded-none h-32 text-sm focus-visible:ring-primary placeholder:text-muted-foreground" 
                            {...field} 
                            data-testid="textarea-tip-message"
                          />
                        </FormControl>
                        <FormMessage className="font-mono text-xs text-primary" />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={tipForm.control}
                    name="anonymous"
                    render={({ field }) => (
                      <FormItem className="flex flex-row items-center justify-between rounded-none border border-border p-4 bg-background">
                        <div className="space-y-0.5">
                          <FormLabel className="text-base font-mono text-white">Submit Anonymously</FormLabel>
                          <FormDescription className="text-xs font-mono text-muted-foreground">
                            Your name and email will not be recorded.
                          </FormDescription>
                        </div>
                        <FormControl>
                          <Switch
                            checked={field.value}
                            onCheckedChange={field.onChange}
                            className="data-[state=checked]:bg-primary"
                            data-testid="switch-tip-anonymous"
                          />
                        </FormControl>
                      </FormItem>
                    )}
                  />

                  {!isAnonymous && (
                    <div className="grid grid-cols-2 gap-4 animate-in fade-in slide-in-from-top-2 duration-300">
                      <FormField
                        control={tipForm.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem>
                            <FormControl>
                              <Input placeholder="NAME" {...field} className="bg-background border-border font-mono rounded-none h-10 text-sm focus-visible:ring-primary placeholder:text-muted-foreground" data-testid="input-tip-name" />
                            </FormControl>
                            <FormMessage className="font-mono text-xs text-primary" />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={tipForm.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormControl>
                              <Input placeholder="EMAIL" {...field} className="bg-background border-border font-mono rounded-none h-10 text-sm focus-visible:ring-primary placeholder:text-muted-foreground" data-testid="input-tip-email" />
                            </FormControl>
                            <FormMessage className="font-mono text-xs text-primary" />
                          </FormItem>
                        )}
                      />
                    </div>
                  )}

                  <Button type="submit" className="w-full bg-secondary hover:bg-secondary/90 text-background font-mono font-bold tracking-widest uppercase rounded-none h-12" data-testid="button-submit-tip">
                    Transmit Securely
                  </Button>
                </form>
              </Form>
            </div>
          </section>
        </div>
      </main>

      {/* 8. Footer */}
      <footer className="bg-black text-muted-foreground border-t border-border py-12 md:py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="md:col-span-2">
              <h3 className="font-serif text-2xl font-bold text-white mb-4 uppercase tracking-wider">Guerrilla Journalism</h3>
              <p className="font-mono text-sm max-w-sm mb-6 uppercase text-primary font-bold tracking-widest">
                The truth doesn't care about your approval ratings.
              </p>
              <div className="space-y-1 font-mono text-xs">
                <p>CONTACT: secure@guerrillajournalism.com</p>
                <p>SIGNAL: +1 (555) 019-8243</p>
                <div className="mt-4 pt-4 border-t border-border/50">
                  <p className="text-gray-500 mb-1">PGP FINGERPRINT:</p>
                  <p className="text-white bg-card p-2 border border-border inline-block break-all">
                    4A2F 8B3C 1D9E 7F2A 6C5B 4E3D 2A1F 9B8E 7C6D 5A4B
                  </p>
                </div>
              </div>
            </div>
            
            <div>
              <h4 className="font-mono font-bold text-white mb-6 uppercase tracking-widest">Sections</h4>
              <ul className="space-y-3 font-mono text-sm">
                <li><a href="#" className="hover:text-primary transition-colors uppercase">Finance</a></li>
                <li><a href="#" className="hover:text-primary transition-colors uppercase">Judiciary</a></li>
                <li><a href="#" className="hover:text-primary transition-colors uppercase">Environment</a></li>
                <li><a href="#" className="hover:text-primary transition-colors uppercase">Local Government</a></li>
                <li><a href="#" className="hover:text-primary transition-colors uppercase">Immigration</a></li>
                <li><a href="#" className="hover:text-primary transition-colors uppercase">Technology</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-mono font-bold text-white mb-6 uppercase tracking-widest">Organization</h4>
              <ul className="space-y-3 font-mono text-sm">
                <li><a href="#" className="hover:text-primary transition-colors uppercase">About Us</a></li>
                <li><a href="#" className="hover:text-primary transition-colors uppercase">Our Process</a></li>
                <li><a href="#" className="hover:text-primary transition-colors uppercase">Transparency Report</a></li>
                <li><a href="#" className="hover:text-primary transition-colors uppercase">Financials</a></li>
                <li><a href="#" className="hover:text-primary transition-colors uppercase">Careers</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4 font-mono text-xs text-gray-600 uppercase tracking-widest">
            <p>&copy; {new Date().getFullYear()} Guerrilla Journalism. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
