import { ArrowRight } from "lucide-react";
export default function HeroSection() {
  return (
    <div className="w-full  h-full  flex flex-col items-center justify-center ">
      <h1 className="text-6xl font-bold mb-4 mx-75 text-center mt-10">
        Welcome to task, your app for quick task
      </h1>
      <p className="mx-87.5 text-xl text-gray-600 text-center">
        Organize sua vida em segundos. Adicione tarefas, defina prazos e receba
        lembretes sem complicações. A maneira mais rápida de tirar as pendências
        da cabeça e colocar no papel digital. Minimalista, focado e eficiente.
      </p>{" "}
      <button className="bg-green-500 flex hover:bg-green-600 cursor-pointer text-white text-md  mt-8 py-3 px-8 rounded">
        Começar agora <ArrowRight className="ml-2" />
      </button>
      <div className="flex space-x-22 mt-32 text-gray-400">
        <span> FAcebook</span>
        <span>Twitter</span>
        <span>Instagram</span>
        <span>Linkedin</span>
      </div>
    </div>
  );
}
