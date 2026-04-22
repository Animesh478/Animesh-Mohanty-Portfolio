import React, { useState } from "react";
import { Mail, Github, Linkedin, Send, MapPin, Phone } from "lucide-react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { Label } from "../ui/label";
import { toast } from "sonner";
import { personalInfo } from "../../mock";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitting, setSubmitting] = useState(false);

  const onChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error("Please fill all fields");
      return;
    }
    setSubmitting(true);
    // mock submission — persist locally for now
    const saved = JSON.parse(localStorage.getItem("contact_submissions") || "[]");
    saved.push({ ...form, at: new Date().toISOString() });
    localStorage.setItem("contact_submissions", JSON.stringify(saved));

    setTimeout(() => {
      toast.success("Message sent! I'll get back to you soon.");
      setForm({ name: "", email: "", message: "" });
      setSubmitting(false);
    }, 700);
  };

  return (
    <section id="contact" className="py-24 border-t border-zinc-900">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-14">
          <div className="text-xs font-mono uppercase tracking-[0.2em] text-emerald-400 mb-3">
            // contact
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-zinc-50 tracking-tight">
            Let's build something.
          </h2>
          <p className="mt-4 text-zinc-400 max-w-2xl">
            Have a SaaS idea, a product to ship, or an AI feature to integrate?
            I'd love to hear about it.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-6">
          <div className="lg:col-span-2 space-y-4">
            <a
              href={`mailto:${personalInfo.email}`}
              className="card-lift block rounded-2xl border border-zinc-800 bg-zinc-950/60 p-5"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                  <Mail className="w-4 h-4 text-emerald-400" />
                </div>
                <div>
                  <div className="text-xs font-mono text-zinc-500 uppercase tracking-wider">
                    Email
                  </div>
                  <div className="text-zinc-100 text-sm">{personalInfo.email}</div>
                </div>
              </div>
            </a>

            <a
              href={personalInfo.github}
              target="_blank"
              rel="noreferrer"
              className="card-lift block rounded-2xl border border-zinc-800 bg-zinc-950/60 p-5"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                  <Github className="w-4 h-4 text-emerald-400" />
                </div>
                <div>
                  <div className="text-xs font-mono text-zinc-500 uppercase tracking-wider">
                    GitHub
                  </div>
                  <div className="text-zinc-100 text-sm">@Animesh478</div>
                </div>
              </div>
            </a>

            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noreferrer"
              className="card-lift block rounded-2xl border border-zinc-800 bg-zinc-950/60 p-5"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                  <Linkedin className="w-4 h-4 text-emerald-400" />
                </div>
                <div>
                  <div className="text-xs font-mono text-zinc-500 uppercase tracking-wider">
                    LinkedIn
                  </div>
                  <div className="text-zinc-100 text-sm">Animesh Mohanty</div>
                </div>
              </div>
            </a>

            <div className="rounded-2xl border border-zinc-800 bg-zinc-950/60 p-5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center">
                  <Phone className="w-4 h-4 text-zinc-400" />
                </div>
                <div>
                  <div className="text-xs font-mono text-zinc-500 uppercase tracking-wider">
                    Phone
                  </div>
                  <div className="text-zinc-100 text-sm">{personalInfo.phone}</div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-zinc-800 bg-zinc-950/60 p-5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center">
                  <MapPin className="w-4 h-4 text-zinc-400" />
                </div>
                <div>
                  <div className="text-xs font-mono text-zinc-500 uppercase tracking-wider">
                    Based in
                  </div>
                  <div className="text-zinc-100 text-sm">Hyderabad, India • Remote-friendly</div>
                </div>
              </div>
            </div>
          </div>

          <form
            onSubmit={onSubmit}
            className="lg:col-span-3 rounded-2xl border border-zinc-800 bg-zinc-950/60 p-6 sm:p-8 space-y-5"
          >
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-zinc-300 text-xs font-mono uppercase tracking-wider">
                  Name
                </Label>
                <Input
                  id="name"
                  name="name"
                  value={form.name}
                  onChange={onChange}
                  placeholder="Jane Doe"
                  className="bg-zinc-900/60 border-zinc-800 text-zinc-100 placeholder:text-zinc-600 focus-visible:ring-emerald-500/40"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email" className="text-zinc-300 text-xs font-mono uppercase tracking-wider">
                  Email
                </Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={onChange}
                  placeholder="jane@company.com"
                  className="bg-zinc-900/60 border-zinc-800 text-zinc-100 placeholder:text-zinc-600 focus-visible:ring-emerald-500/40"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="message" className="text-zinc-300 text-xs font-mono uppercase tracking-wider">
                Message
              </Label>
              <Textarea
                id="message"
                name="message"
                rows={6}
                value={form.message}
                onChange={onChange}
                placeholder="Tell me about your project or idea..."
                className="bg-zinc-900/60 border-zinc-800 text-zinc-100 placeholder:text-zinc-600 focus-visible:ring-emerald-500/40 resize-none"
              />
            </div>
            <div className="flex items-center justify-between pt-2">
              <p className="text-xs text-zinc-500 font-mono">
                Avg. reply time: under 24h
              </p>
              <Button
                type="submit"
                disabled={submitting}
                className="bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-semibold"
              >
                {submitting ? "Sending..." : "Send Message"}
                <Send className="ml-2 w-4 h-4" />
              </Button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
