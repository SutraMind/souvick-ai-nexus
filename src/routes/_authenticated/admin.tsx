import { useEffect, useMemo, useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { LogOut, Plus, Save, Trash2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import {
  getAdminStatus,
  getSiteContent,
  saveSiteContent,
} from "@/lib/content.functions";
import {
  defaultSiteContent,
  emptyProject,
  emptyPublication,
  emptyResearchArea,
  type ContentLink,
  type SiteContent,
} from "@/lib/site-content";
import { Field, ListEditor, StringList } from "@/components/admin/fields";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export const Route = createFileRoute("/_authenticated/admin")({
  head: () => ({
    meta: [
      { title: "Content dashboard — Souvick Das" },
      {
        name: "description",
        content: "Private dashboard to edit every section of the portfolio site.",
      },
      { property: "og:title", content: "Content dashboard — Souvick Das" },
      {
        property: "og:description",
        content: "Private dashboard to edit every section of the portfolio site.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: AdminPage,
});

const TABS = [
  "Profile",
  "About",
  "Research",
  "Projects",
  "Publications",
  "Datasets",
  "Skills",
  "Navigation",
] as const;
type Tab = (typeof TABS)[number];

const LINK_KINDS: ContentLink["kind"][] = ["link", "github", "hf", "paper", "doi"];

function LinksEditor({
  links,
  onChange,
}: {
  links: ContentLink[];
  onChange: (links: ContentLink[]) => void;
}) {
  const set = (i: number, patch: Partial<ContentLink>) =>
    onChange(links.map((l, idx) => (idx === i ? { ...l, ...patch } : l)));
  return (
    <div className="space-y-2">
      <Label className="font-mono text-[11px] tracking-wide text-muted-foreground uppercase">
        Links
      </Label>
      {links.map((link, i) => (
        <div key={i} className="flex flex-wrap items-center gap-2">
          <Input
            className="min-w-32 flex-1"
            placeholder="Label"
            value={link.label}
            onChange={(e) => set(i, { label: e.target.value })}
          />
          <Input
            className="min-w-48 flex-[2]"
            placeholder="https://…"
            value={link.href}
            onChange={(e) => set(i, { href: e.target.value })}
          />
          <select
            className="h-9 rounded-md border border-input bg-background px-2 text-sm"
            value={link.kind}
            aria-label="Link type"
            onChange={(e) => set(i, { kind: e.target.value as ContentLink["kind"] })}
          >
            {LINK_KINDS.map((k) => (
              <option key={k} value={k}>
                {k}
              </option>
            ))}
          </select>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label="Remove link"
            onClick={() => onChange(links.filter((_, idx) => idx !== i))}
          >
            <Trash2 className="size-4" />
          </Button>
        </div>
      ))}
      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={() => onChange([...links, { label: "", href: "", kind: "link" }])}
      >
        <Plus className="size-3.5" /> Add link
      </Button>
    </div>
  );
}

function AdminPage() {
  const navigate = useNavigate();
  const load = useServerFn(getSiteContent);
  const save = useServerFn(saveSiteContent);
  const checkAdmin = useServerFn(getAdminStatus);

  const [content, setContent] = useState<SiteContent>(defaultSiteContent);
  const [tab, setTab] = useState<Tab>("Profile");
  const [state, setState] = useState<"loading" | "ready" | "denied">("loading");
  const [status, setStatus] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [email, setEmail] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const [admin, loaded] = await Promise.all([checkAdmin({ data: undefined }), load()]);
        if (cancelled) return;
        setEmail(admin.email);
        setContent(loaded);
        setState(admin.isAdmin ? "ready" : "denied");
      } catch {
        if (!cancelled) setState("denied");
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [checkAdmin, load]);

  const profile = content.profile;
  const update = <K extends keyof SiteContent>(key: K, value: SiteContent[K]) =>
    setContent((c) => ({ ...c, [key]: value }));
  const updateProfile = (patch: Partial<SiteContent["profile"]>) =>
    setContent((c) => ({ ...c, profile: { ...c.profile, ...patch } }));

  async function handleSave() {
    setSaving(true);
    setStatus(null);
    try {
      await save({ data: content });
      setStatus("Saved. Refresh the site to see the changes.");
    } catch (err) {
      setStatus(err instanceof Error ? err.message : "Save failed.");
    } finally {
      setSaving(false);
    }
  }

  async function handleSignOut() {
    await supabase.auth.signOut();
    navigate({ to: "/auth", replace: true });
  }

  const body = useMemo(() => {
    switch (tab) {
      case "Profile":
        return (
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Name" value={profile.name} onChange={(v) => updateProfile({ name: v })} />
            <Field label="Role" value={profile.role} onChange={(v) => updateProfile({ role: v })} />
            <Field label="Institution" value={profile.institution} onChange={(v) => updateProfile({ institution: v })} />
            <Field label="Lab / Group" value={profile.lab} onChange={(v) => updateProfile({ lab: v })} />
            <Field label="Location" value={profile.location} onChange={(v) => updateProfile({ location: v })} />
            <Field label="Email" value={profile.email} onChange={(v) => updateProfile({ email: v })} />
            <div className="sm:col-span-2">
              <Field
                label="Hero positioning line"
                value={profile.positioning}
                multiline
                rows={3}
                onChange={(v) => updateProfile({ positioning: v })}
              />
            </div>
            <div className="sm:col-span-2">
              <StringList
                label="Hero taglines (typewriter)"
                items={profile.taglines}
                onChange={(taglines) => updateProfile({ taglines })}
              />
            </div>
            <div className="sm:col-span-2 space-y-4 rounded-xl border border-border bg-surface p-5">
              <p className="font-mono text-[11px] tracking-wide text-muted-foreground uppercase">
                Hero stats
              </p>
              {profile.stats.map((stat, i) => (
                <div key={i} className="flex items-center gap-2">
                  <Input
                    value={stat.value}
                    placeholder="13+"
                    onChange={(e) =>
                      updateProfile({
                        stats: profile.stats.map((s, idx) =>
                          idx === i ? { ...s, value: e.target.value } : s,
                        ),
                      })
                    }
                  />
                  <Input
                    value={stat.label}
                    placeholder="Publications"
                    onChange={(e) =>
                      updateProfile({
                        stats: profile.stats.map((s, idx) =>
                          idx === i ? { ...s, label: e.target.value } : s,
                        ),
                      })
                    }
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    aria-label="Remove stat"
                    onClick={() =>
                      updateProfile({ stats: profile.stats.filter((_, idx) => idx !== i) })
                    }
                  >
                    <Trash2 className="size-4" />
                  </Button>
                </div>
              ))}
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() =>
                  updateProfile({ stats: [...profile.stats, { value: "", label: "" }] })
                }
              >
                <Plus className="size-3.5" /> Add stat
              </Button>
            </div>
            <Field label="GitHub URL" value={profile.links.github} onChange={(v) => updateProfile({ links: { ...profile.links, github: v } })} />
            <Field label="LinkedIn URL" value={profile.links.linkedin} onChange={(v) => updateProfile({ links: { ...profile.links, linkedin: v } })} />
            <Field label="Google Scholar URL" value={profile.links.scholar} onChange={(v) => updateProfile({ links: { ...profile.links, scholar: v } })} />
            <Field label="Hugging Face URL" value={profile.links.huggingface} onChange={(v) => updateProfile({ links: { ...profile.links, huggingface: v } })} />
            <div className="sm:col-span-2">
              <Field
                label="Contact blurb"
                value={profile.contactBlurb}
                multiline
                rows={3}
                onChange={(v) => updateProfile({ contactBlurb: v })}
              />
            </div>
          </div>
        );
      case "About":
        return (
          <div className="space-y-6">
            <StringList
              label="Bio paragraphs"
              items={profile.bio}
              multiline
              onChange={(bio) => updateProfile({ bio })}
            />
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-4 rounded-xl border border-border bg-surface p-5">
                <p className="font-mono text-[11px] tracking-wide text-muted-foreground uppercase">
                  Current
                </p>
                <Field
                  label="Title"
                  value={profile.currentRole.title}
                  onChange={(v) => updateProfile({ currentRole: { ...profile.currentRole, title: v } })}
                />
                <Field
                  label="Subtitle"
                  value={profile.currentRole.subtitle}
                  onChange={(v) => updateProfile({ currentRole: { ...profile.currentRole, subtitle: v } })}
                />
              </div>
              <div className="space-y-4 rounded-xl border border-border bg-surface p-5">
                <p className="font-mono text-[11px] tracking-wide text-muted-foreground uppercase">
                  Previously
                </p>
                <Field
                  label="Title"
                  value={profile.previousRole.title}
                  onChange={(v) => updateProfile({ previousRole: { ...profile.previousRole, title: v } })}
                />
                <Field
                  label="Subtitle"
                  value={profile.previousRole.subtitle}
                  onChange={(v) => updateProfile({ previousRole: { ...profile.previousRole, subtitle: v } })}
                />
              </div>
            </div>
          </div>
        );
      case "Research":
        return (
          <ListEditor
            title="Research areas"
            items={content.researchAreas}
            onChange={(v) => update("researchAreas", v)}
            makeNew={() => ({ ...emptyResearchArea, id: `area-${Date.now()}` })}
            titleOf={(a) => a.title}
            renderItem={(area, set) => (
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Title" value={area.title} onChange={(v) => set({ title: v })} />
                <Field label="Slug / id" value={area.id} onChange={(v) => set({ id: v })} />
                <div className="sm:col-span-2">
                  <Field
                    label="Description"
                    value={area.description}
                    multiline
                    onChange={(v) => set({ description: v })}
                  />
                </div>
                <div className="space-y-1.5">
                  <Label className="font-mono text-[11px] tracking-wide text-muted-foreground uppercase">
                    Icon
                  </Label>
                  <select
                    className="h-9 w-full rounded-md border border-input bg-background px-2 text-sm"
                    value={area.icon}
                    onChange={(e) => set({ icon: e.target.value as typeof area.icon })}
                  >
                    {["shield", "search", "scale", "heart", "network"].map((k) => (
                      <option key={k} value={k}>
                        {k}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1.5">
                  <Label className="font-mono text-[11px] tracking-wide text-muted-foreground uppercase">
                    Card width
                  </Label>
                  <select
                    className="h-9 w-full rounded-md border border-input bg-background px-2 text-sm"
                    value={area.span}
                    onChange={(e) => set({ span: e.target.value as typeof area.span })}
                  >
                    <option value="normal">normal</option>
                    <option value="wide">wide</option>
                  </select>
                </div>
              </div>
            )}
          />
        );
      case "Projects":
        return (
          <ListEditor
            title="Projects"
            items={content.projects}
            onChange={(v) => update("projects", v)}
            makeNew={() => ({ ...emptyProject, id: `project-${Date.now()}` })}
            titleOf={(p) => p.title}
            renderItem={(project, set) => (
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Title" value={project.title} onChange={(v) => set({ title: v })} />
                <Field label="Slug / id" value={project.id} onChange={(v) => set({ id: v })} />
                <Field label="Affiliation" value={project.affiliation} onChange={(v) => set({ affiliation: v })} />
                <Field
                  label="Status (Active / Ongoing / Published / Released)"
                  value={project.status}
                  onChange={(v) => set({ status: v })}
                />
                <div className="sm:col-span-2">
                  <Field
                    label="Description"
                    value={project.description}
                    multiline
                    rows={5}
                    onChange={(v) => set({ description: v })}
                  />
                </div>
                <div className="sm:col-span-2">
                  <Field
                    label="Tags (comma separated)"
                    value={project.tags.join(", ")}
                    onChange={(v) =>
                      set({
                        tags: v
                          .split(",")
                          .map((t) => t.trim())
                          .filter(Boolean),
                      })
                    }
                  />
                </div>
                <div className="sm:col-span-2">
                  <LinksEditor links={project.links} onChange={(links) => set({ links })} />
                </div>
              </div>
            )}
          />
        );
      case "Publications":
      case "Datasets": {
        const key = tab === "Publications" ? "publications" : "datasets";
        return (
          <ListEditor
            title={tab}
            items={content[key]}
            onChange={(v) => update(key, v)}
            makeNew={() => ({ ...emptyPublication })}
            titleOf={(p) => p.title}
            renderItem={(entry, set) => (
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <Field label="Title" value={entry.title} onChange={(v) => set({ title: v })} />
                </div>
                <Field label="Venue" value={entry.venue} onChange={(v) => set({ venue: v })} />
                <Field label="Type" value={entry.type} onChange={(v) => set({ type: v })} />
                <Field label="Year" value={entry.year} onChange={(v) => set({ year: v })} />
                <div className="sm:col-span-2">
                  <LinksEditor links={entry.links} onChange={(links) => set({ links })} />
                </div>
              </div>
            )}
          />
        );
      }
      case "Skills":
        return (
          <ListEditor
            title="Skill groups"
            items={content.skillGroups}
            onChange={(v) => update("skillGroups", v)}
            makeNew={() => ({ label: "New group", items: [] })}
            titleOf={(g) => g.label}
            renderItem={(group, set) => (
              <div className="space-y-4">
                <Field label="Group label" value={group.label} onChange={(v) => set({ label: v })} />
                <Field
                  label="Items (comma separated)"
                  value={group.items.join(", ")}
                  multiline
                  rows={3}
                  onChange={(v) =>
                    set({
                      items: v
                        .split(",")
                        .map((t) => t.trim())
                        .filter(Boolean),
                    })
                  }
                />
              </div>
            )}
          />
        );
      case "Navigation":
        return (
          <ListEditor
            title="Navigation items"
            items={content.navItems}
            onChange={(v) => update("navItems", v)}
            makeNew={() => ({ label: "New", href: "#home" })}
            titleOf={(n) => n.label}
            renderItem={(item, set) => (
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Label" value={item.label} onChange={(v) => set({ label: v })} />
                <Field label="Anchor (e.g. #projects)" value={item.href} onChange={(v) => set({ href: v })} />
              </div>
            )}
          />
        );
    }
  }, [tab, content, profile]);

  if (state === "loading") {
    return (
      <main className="dark flex min-h-screen items-center justify-center bg-background text-muted-foreground">
        <p className="font-mono text-sm">Loading dashboard…</p>
      </main>
    );
  }

  if (state === "denied") {
    return (
      <main className="dark flex min-h-screen flex-col items-center justify-center gap-4 bg-background px-5 text-center text-foreground">
        <h1 className="text-xl font-semibold">Not authorised</h1>
        <p className="max-w-sm text-sm text-muted-foreground">
          {email ? `${email} is not an admin for this site.` : "You do not have access."}{" "}
          Sign in with the allow-listed account.
        </p>
        <Button variant="outline" onClick={handleSignOut}>
          <LogOut className="size-4" /> Sign out
        </Button>
      </main>
    );
  }

  return (
    <main className="dark min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-20 border-b border-border bg-background/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-5 py-4">
          <div>
            <h1 className="text-base font-semibold tracking-tight">
              Content dashboard<span className="accent-gradient-text">.</span>
            </h1>
            <p className="font-mono text-[11px] text-muted-foreground">{email}</p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" onClick={handleSignOut}>
              <LogOut className="size-4" /> Sign out
            </Button>
            <Button size="sm" onClick={handleSave} disabled={saving}>
              <Save className="size-4" /> {saving ? "Saving…" : "Save changes"}
            </Button>
          </div>
        </div>
        <div className="mx-auto flex max-w-5xl gap-1 overflow-x-auto px-5 pb-3">
          {TABS.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTab(t)}
              className={`shrink-0 rounded-md px-3 py-1.5 font-mono text-xs transition-colors ${
                tab === t
                  ? "bg-surface-2 text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </header>

      {status && (
        <p
          role="status"
          className="mx-auto max-w-5xl px-5 pt-4 font-mono text-xs text-muted-foreground"
        >
          {status}
        </p>
      )}

      <div className="mx-auto max-w-5xl px-5 py-8">{body}</div>
    </main>
  );
}
