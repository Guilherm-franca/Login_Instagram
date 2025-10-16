import React from 'react';

export default function App() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50">
      <div className="flex flex-col md:flex-row items-center justify-center md:space-x-8 w-full max-w-4xl px-4">
        <div className="hidden md:flex w-1/2 justify-center">
          <img
            src="https://static.cdninstagram.com/images/instagram/xig/homepage/screenshots/screenshot1-2x.png?__d=www"
            alt="Instagram mockup"
            className="max-w-sm"
          />
        </div>

        <div className="flex flex-col items-center w-full md:w-1/2 max-w-sm">
          <div className="bg-white border border-gray-300 w-full px-10 py-8 flex flex-col items-center">
            <h1 className="text-4xl font-bold font-sans mb-6">Instagram</h1>
            
            <form className="flex flex-col w-full space-y-2">
              <input
                type="text"
                placeholder="Número de celular ou e-mail"
                className="border border-gray-300 rounded-sm bg-gray-50 px-2 py-2 text-sm focus:outline-none"
              />
              <input
                type="text"
                placeholder="Nome completo"
                className="border border-gray-300 rounded-sm bg-gray-50 px-2 py-2 text-sm focus:outline-none"
              />
              <input
                type="text"
                placeholder="Nome de usuário"
                className="border border-gray-300 rounded-sm bg-gray-50 px-2 py-2 text-sm focus:outline-none"
              />
              <input
                type="password"
                placeholder="Senha"
                className="border border-gray-300 rounded-sm bg-gray-50 px-2 py-2 text-sm focus:outline-none"
              />
              <button
                type="submit"
                className="bg-blue-500 text-white font-semibold rounded-md py-2 mt-2 hover:bg-blue-600 transition"
              >
                Cadastre-se
              </button>
            </form>

            <p className="text-gray-400 text-xs text-center mt-5">
              As pessoas que usam nosso serviço podem ter enviado suas informações de contato para o Instagram. <br />
              <span className="text-gray-500">Saiba mais</span>
            </p>

            <p className="text-gray-400 text-xs text-center mt-4">
              Ao se cadastrar, você concorda com nossos <br />
              <span className="text-gray-500 font-semibold">Termos, Política de Privacidade e Política de Cookies</span>.
            </p>
          </div>

          <div className="bg-white border border-gray-300 w-full mt-3 py-4 text-center">
            <p className="text-sm">
              Tem uma conta?{' '}
              <a href="#" className="text-blue-500 font-semibold">
                Conecte-se
              </a>
            </p>
          </div>

          <div className="mt-5 text-center">
            <p className="text-sm mb-2">Obtenha o aplicativo.</p>
            <div className="flex justify-center space-x-2">
              <img
                src="https://static.cdninstagram.com/rsrc.php/v3/ye/r/YJxGW4sSBDT.png"
                alt="Baixar na App Store"
                className="h-10"
              />
              <img
                src="https://static.cdninstagram.com/rsrc.php/v3/yD/r/DmZ6K0NshvN.png"
                alt="Baixar no Google Play"
                className="h-10"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
