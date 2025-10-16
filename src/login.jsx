import React from "react";

export default function SignUp() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="flex flex-col md:flex-row items-center justify-center gap-8 max-w-6xl w-full">

        {/* Imagem do celular - desktop */}
        <div className="hidden md:flex flex-1 justify-center">
          <img
            src="/mockup-phone.png"
            alt="Mockup Instagram"
            className="w-80 h-auto drop-shadow-lg"
          />
        </div>

        {/* Formulário */}
        <div className="w-full max-w-sm bg-white border border-gray-300 p-8 flex flex-col items-center rounded-md shadow-sm">
          <h1 className="mb-6 text-4xl font-semibold tracking-widest font-sans">
            Instagram
          </h1>

          <button className="w-full mb-4 py-2 bg-blue-600 text-white text-sm font-semibold rounded-md hover:bg-blue-700 flex items-center justify-center gap-2">
            {/* Se quiser, adiciona um ícone Facebook aqui */}
            Entrar com Facebook
          </button>

          <div className="flex items-center w-full mb-4">
            <div className="flex-grow h-px bg-gray-300"></div>
            <span className="px-3 text-gray-500 text-xs font-semibold">OU</span>
            <div className="flex-grow h-px bg-gray-300"></div>
          </div>

          <form className="w-full flex flex-col gap-3">
            <input
              type="text"
              placeholder="Celular ou email"
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <input
              type="text"
              placeholder="Nome completo"
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <input
              type="text"
              placeholder="Nome de usuário"
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <input
              type="password"
              placeholder="Senha"
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <button
              type="submit"
              className="mt-2 w-full py-2 bg-blue-500 text-white text-sm font-semibold rounded-md hover:bg-blue-600 shadow"
            >
              Cadastre-se
            </button>
          </form>

          <p className="mt-4 text-xs text-gray-500 text-center">
            Ao se inscrever, você concorda com nossos{" "}
            <span className="text-blue-500 cursor-pointer hover:underline">
              Termos
            </span>
            ,{" "}
            <span className="text-blue-500 cursor-pointer hover:underline">
              Política de Privacidade
            </span>{" "}
            e{" "}
            <span className="text-blue-500 cursor-pointer hover:underline">
              Política de Cookies
            </span>
            .
          </p>
        </div>

        {/* Link para login no mobile */}
        <div className="md:hidden flex flex-col items-center mt-4">
          <div className="w-full max-w-sm bg-white border border-gray-300 p-4 text-center rounded-md shadow">
            <span className="text-sm">Tem uma conta? </span>
            <a href="#" className="text-blue-500 font-semibold cursor-pointer hover:underline">
              Entrar
            </a>
          </div>
        </div>
      </div>

      {/* Link para login no desktop */}
      <div className="hidden md:flex flex-col items-center mt-6">
        <div className="w-full max-w-sm bg-white border border-gray-300 p-4 text-center rounded-md shadow">
          <span className="text-sm">Tem uma conta? </span>
          <a href="#" className="text-blue-500 font-semibold cursor-pointer hover:underline">
            Entrar
          </a>
        </div>
      </div>
    </div>
  );
}
