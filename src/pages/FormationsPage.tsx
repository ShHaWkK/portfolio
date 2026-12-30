import { useEffect } from 'react'
import { Sheet, SheetH2 } from '../components/cv/Sheet'
import { FORMATIONS, CATALOGUE_PDF } from '../data/formations'

const LIST = 'pl-[1.3em] space-y-0.5 print:space-y-0 marker:text-zinc-500'

const FormationsPage = () => {
  useEffect(() => {
    document.title = 'Catalogue des formations - Alexandre UZAN'
  }, [])

  return (
    <Sheet
      title="Catalogue des formations"
      subtitle="Cybersécurité, infrastructure et DevOps"
      status="Formateur indépendant, Paris et Île-de-France, actuellement en distanciel uniquement"
      pdf={CATALOGUE_PDF}
    >
      <SheetH2>Le formateur</SheetH2>
      <ul className={`list-disc ${LIST}`}>
        <li>Une dizaine de sessions animées depuis juin 2026 pour des organismes de formation certifiés Qualiopi.</li>
        <li>Praticien en parallèle : BSRQ Media depuis 2024, aujourd'hui analyste SOC / DevSecOps, et Master 2 Cybersécurité à l'ESGI. Les exemples et les labs viennent du terrain.</li>
      </ul>

      <SheetH2>Les formations</SheetH2>
      <ol className="space-y-0.5 print:space-y-0">
        {FORMATIONS.map((f, i) => (
          <li key={f.title} className="flex justify-between gap-4 border-b border-zinc-200 py-0.5">
            <a href={`#formation-${i + 1}`} className="hover:underline">{i + 1}. {f.title}</a>
            <span className="text-zinc-600 whitespace-nowrap">{f.duration}</span>
          </li>
        ))}
      </ol>

      <SheetH2>Modalités</SheetH2>
      <ul className={`list-disc ${LIST}`}>
        <li>Apports théoriques, démonstrations et travaux pratiques sur lab, avec environ 60 % de pratique.</li>
        <li>Évaluation des acquis par QCM et mise en situation en fin de formation.</li>
        <li>Durées et programmes indicatifs, adaptés au niveau du groupe et aux besoins du client (intra-entreprise).</li>
      </ul>

      {FORMATIONS.map((f, i) => (
        <section key={f.title} id={`formation-${i + 1}`} className="break-inside-avoid">
          <SheetH2>{i + 1}. {f.title}</SheetH2>
          <p><strong>Durée :</strong> {f.duration}</p>
          <p><strong>Public :</strong> {f.audience}</p>
          <p><strong>Prérequis :</strong> {f.prerequisites}</p>
          <p className="font-bold mt-1.5 print:mt-[3pt]">Objectifs</p>
          <ul className={`list-disc ${LIST}`}>{f.goals.map(g => <li key={g}>{g}</li>)}</ul>
          <p className="font-bold mt-1.5 print:mt-[3pt]">Programme</p>
          <ol className={`list-decimal ${LIST}`}>{f.program.map(p => <li key={p}>{p}</li>)}</ol>
        </section>
      ))}
    </Sheet>
  )
}

export default FormationsPage
