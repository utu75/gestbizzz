import React, { useMemo, useState } from "react";
import {
  Activity, AlertTriangle, BatteryCharging, Bug, Camera, Plus,
  Radio, ShieldCheck, Wifi, Zap,
} from "lucide-react";
import { Button } from "../components/ui/button";

const initialDevices = [
  { id: 1, name: "Harpes électriques H2", type: "Harpe électrique", site: "Rucher H2", status: "Actif", battery: 82, captures: 14, check: "Aujourd’hui, 07:35", icon: Zap },
  { id: 2, name: "Piège sélectif entrée nord", type: "Piège sélectif", site: "Rucher H1", status: "À contrôler", battery: null, captures: 9, check: "Hier, 18:10", icon: Bug },
  { id: 3, name: "Caméra de comptage VAIHI", type: "Caméra IA", site: "Rucher VAIHI", status: "Actif", battery: 64, captures: 21, check: "Aujourd’hui, 08:02", icon: Camera },
  { id: 4, name: "Muselières T2", type: "Protection d’entrée", site: "Rucher T2", status: "Installé", battery: null, captures: 0, check: "28 nov. 2026", icon: ShieldCheck },
];

const AntiFrelons = () => {
  const [devices, setDevices] = useState(initialDevices);
  const [period, setPeriod] = useState("7 jours");
  const captures = useMemo(() => devices.reduce((sum, item) => sum + item.captures, 0), [devices]);

  const addDemoDevice = () => setDevices((current) => [...current, {
    id: Date.now(), name: "Nouveau dispositif", type: "Piège sélectif", site: "À affecter",
    status: "À installer", battery: null, captures: 0, check: "Jamais", icon: Bug,
  }]);

  return (
    <div className="mx-auto max-w-[1500px] space-y-6 p-4 sm:p-6 lg:p-7">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="flex items-center gap-2 text-xs font-black uppercase tracking-[.18em] text-[#98680d]"><ShieldCheck className="h-4 w-4" /> Protection des colonies</div>
          <h1 className="mt-2 text-2xl font-black text-slate-900">Dispositifs anti-frelons</h1>
          <p className="mt-1 text-sm text-slate-500">Installation, surveillance et relevé des captures par rucher.</p>
        </div>
        <Button onClick={addDemoDevice} className="gap-2 bg-[#173426] text-white hover:bg-[#214b37]"><Plus className="h-4 w-4" /> Ajouter un dispositif</Button>
      </div>

      <section className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {[
          [ShieldCheck, devices.length, "Dispositifs suivis", "bg-emerald-50 text-emerald-700"],
          [Bug, captures, `Captures · ${period}`, "bg-amber-50 text-amber-700"],
          [AlertTriangle, 1, "Contrôle nécessaire", "bg-red-50 text-red-700"],
          [Radio, 2, "Équipements connectés", "bg-blue-50 text-blue-700"],
        ].map(([Icon, value, label, color]) => <article key={label} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"><div className="flex items-center justify-between"><div><p className="text-3xl font-black text-slate-900">{value}</p><p className="mt-1 text-xs font-bold text-slate-500">{label}</p></div><span className={`grid h-10 w-10 place-items-center rounded-xl ${color}`}><Icon className="h-5 w-5" /></span></div></article>)}
      </section>

      <section className="grid gap-5 xl:grid-cols-[1.35fr_.65fr]">
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4"><div><h2 className="font-black">Parc de protection</h2><p className="text-xs text-slate-400">État opérationnel par emplacement</p></div><select value={period} onChange={(e)=>setPeriod(e.target.value)} className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-bold"><option>24 heures</option><option>7 jours</option><option>30 jours</option></select></div>
          <div className="divide-y divide-slate-100">
            {devices.map((device) => {
              const Icon = device.icon;
              const alert = device.status === "À contrôler" || device.status === "À installer";
              return <div key={device.id} className="grid gap-3 px-5 py-4 sm:grid-cols-[1fr_auto] sm:items-center"><div className="flex min-w-0 items-center gap-4"><span className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl ${alert ? "bg-red-50 text-red-700" : "bg-[#eaf0ec] text-[#214c36]"}`}><Icon className="h-5 w-5" /></span><div className="min-w-0"><p className="truncate text-sm font-black">{device.name}</p><p className="text-xs text-slate-500">{device.type} · {device.site}</p><div className="mt-2 flex flex-wrap gap-3 text-[10px] text-slate-400"><span className="flex items-center gap-1"><Activity className="h-3 w-3" /> {device.captures} captures</span>{device.battery !== null && <span className="flex items-center gap-1"><BatteryCharging className="h-3 w-3" /> {device.battery}%</span>}<span>{device.check}</span></div></div></div><span className={`w-fit rounded-full px-2.5 py-1 text-[10px] font-black ${alert ? "bg-red-50 text-red-700" : "bg-emerald-50 text-emerald-700"}`}>{device.status}</span></div>;
            })}
          </div>
        </div>

        <aside className="space-y-4">
          <div className="rounded-xl bg-[#173426] p-5 text-white shadow-sm"><div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-[#efc66e]"><Wifi className="h-4 w-4" /> Alerte connectée</div><h2 className="mt-4 text-xl font-black">Pression élevée sur VAIHI</h2><p className="mt-2 text-sm leading-6 text-[#b9cbc1]">Le comptage caméra dépasse le seuil configuré. Une vérification des entrées est recommandée.</p><button className="mt-5 rounded-lg bg-[#e5ae3c] px-4 py-2 text-xs font-black text-[#173426]">Créer une intervention</button></div>
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"><h3 className="font-black">Relevé conseillé</h3><div className="mt-4 space-y-3 text-xs text-slate-600">{["Identifier l’espèce ciblée", "Compter et dater les captures", "Contrôler la sélectivité", "Nettoyer et remettre en service", "Tracer toute intervention électrique"].map((item)=><div key={item} className="flex gap-2"><span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#d89d2c]" />{item}</div>)}</div></div>
        </aside>
      </section>
    </div>
  );
};

export default AntiFrelons;
