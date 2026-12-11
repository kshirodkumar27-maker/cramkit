export type DemoSubject = { id: string; label: string; notes: string }

export const DEMO_SUBJECTS: DemoSubject[] = [
  {
    id: 'em',
    label: 'Physics: Electromagnetism',
    notes: `Electromagnetism — Physics Unit 6
- Electric charge: + and −, like repel / unlike attract. Unit = coulomb (C). e = 1.6×10^-19 C.
- Coulomb's law: F = k·q1·q2 / r², k ≈ 8.99×10^9 N·m²/C². Inverse-square, like gravity.
- Electric field E = F/q (N/C). Field lines point away from + toward −.
- Current I = charge flow per second (amps). Ohm's law V = IR. Power P = IV.
- Moving charges make magnetic fields. Right-hand rule: thumb = current, fingers curl = B field.
- Force on moving charge: F = qvB·sinθ. Force on wire: F = BIL.
- Faraday's law: changing magnetic flux induces an EMF. ε = −dΦ/dt.
- Lenz's law: induced current opposes the change that caused it (the minus sign!).
- Transformers: Vs/Vp = Ns/Np. Only work with AC.
- Maxwell unified E + M → light is an EM wave, c = 3×10^8 m/s.`,
  },
  {
    id: 'orgo',
    label: 'Organic Chemistry',
    notes: `Orgo — Substitution & Elimination (Ch. 7–8)
- Nucleophile = electron-rich, "loves nuclei" (OH−, CN−, NH3). Electrophile = electron-poor carbon.
- Leaving group: weak bases leave best. I− > Br− > Cl− >> F−. OH− is a bad LG unless protonated.
- SN2: one step, backside attack, inversion of config (Walden inversion). Rate = k[substrate][Nu]. Methyl > 1° > 2°, 3° never. Polar aprotic solvents (DMSO, acetone).
- SN1: two steps, carbocation intermediate, racemization. Rate = k[substrate]. 3° > 2°. Polar protic solvents (water, alcohols). Watch for carbocation rearrangements (hydride/methyl shifts).
- E2: one step, strong bulky base (t-BuO−), anti-periplanar H and LG. Zaitsev product usually (more substituted alkene); bulky base → Hofmann.
- E1: goes with SN1, carbocation, heat favors elimination.
- Heat → elimination wins over substitution.`,
  },
  {
    id: 'cell',
    label: 'Cell Biology',
    notes: `Cell Biology — Organelles & Membrane Transport
- Prokaryotes: no nucleus, no membrane-bound organelles (bacteria). Eukaryotes: nucleus + organelles.
- Nucleus: holds DNA, nucleolus makes ribosomes. Nuclear pores control traffic.
- Ribosomes: protein synthesis. Free = cytosol proteins; bound to rough ER = secreted/membrane proteins.
- Rough ER → Golgi (modifies, packages, ships) → vesicles. Smooth ER = lipids + detox.
- Mitochondria: cellular respiration, ATP. Own DNA (endosymbiosis theory). Cristae increase surface area.
- Lysosomes: digestive enzymes, acidic pH ~4.5.
- Plasma membrane: phospholipid bilayer, fluid mosaic model, cholesterol = fluidity buffer.
- Passive transport: diffusion, osmosis, facilitated diffusion (channels/carriers) — no ATP, down gradient.
- Active transport: against gradient, needs ATP. Na+/K+ pump: 3 Na+ out, 2 K+ in.
- Endocytosis / exocytosis for big stuff.`,
  },
]
