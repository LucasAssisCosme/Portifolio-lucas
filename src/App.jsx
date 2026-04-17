import Informacoes from "./components/informacoes";
import Introducao from "./components/introducao";

export default function App() {
  return (
    <>
      <Introducao />
      <Informacoes />
      <div className="bg-blue-100">
     <section className="max-w-6xl mx-auto py-8">
      <div className="flex flex-col gap-2">
      <h2 className="font-semibold text-slate-500 text-3xl text-center">Meus Projetos</h2>
      <p className="text-center text-xl">Meus projetos desenvolvidos em fullstack</p>
      </div>

      <ul className="grid grid-cols-3 mt-6">
        <li className="bg-slate-400 h-52 rounded-xl">
          <div></div>
          <h2>Titulo Projeto</h2>
          <p></p>
        </li>
      </ul>
     </section>
     </div>
    </>
  )
}