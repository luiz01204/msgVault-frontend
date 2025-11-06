import { useState } from "react";
import { Lock, Unlock, Github, Linkedin, Loader2, RefreshCw } from "lucide-react";
import axios from "axios";

// Um componente de helper para o ícone de loading
const Spinner = () => <Loader2 size={20} className="animate-spin" />;

export default function App() {
  // --- State para Encriptação ---
  const [encryptMessage, setEncryptMessage] = useState("");
  const [encryptPassword, setEncryptPassword] = useState("");
  const [encryptedResult, setEncryptedResult] = useState("");
  const [isEncrypting, setIsEncrypting] = useState(false);
  const [encryptError, setEncryptError] = useState("");

  // --- State para Decriptação ---
  const [decryptMessage, setDecryptMessage] = useState("");
  const [decryptPassword, setDecryptPassword] = useState("");
  const [decryptedResult, setDecryptedResult] = useState("");
  const [isDecrypting, setIsDecrypting] = useState(false);
  const [decryptError, setDecryptError] = useState("");

  // --- Classes de Estilo Reutilizáveis ---
  const inputBaseStyle =
    // Fundo cinza escuro, bordas azuis suaves e foco em ciano
    "w-full border border-gray-700/50 bg-gray-800/90 text-gray-100 rounded-lg p-4 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-all duration-200";
  
  const cardStyle =
    // Fundo escuro mais neutro, com mais blur
    "bg-gray-800/80 backdrop-blur-md border border-gray-700 rounded-2xl shadow-2xl w-full max-w-lg p-6 sm:p-8 flex flex-col gap-6";

  const buttonBaseStyle =
    "w-full flex justify-center items-center gap-2 py-3 px-5 rounded-lg font-bold uppercase tracking-wider transition-all duration-300 transform hover:scale-[1.02] active:scale-100 disabled:opacity-60 disabled:scale-100 disabled:cursor-not-allowed";

  // --- Funções ---

  /**
   * Reseta todos os estados da aplicação para os valores iniciais (limpa tudo).
   */
  const handleReset = () => {
    // Reset Encryption state
    setEncryptMessage("");
    setEncryptPassword("");
    setEncryptedResult("");
    setIsEncrypting(false);
    setEncryptError("");

    // Reset Decryption state
    setDecryptMessage("");
    setDecryptPassword("");
    setDecryptedResult("");
    setIsDecrypting(false);
    setDecryptError("");
  };

  const handleEncrypt = async () => {
    setEncryptError("");
    setEncryptedResult("");
    setIsEncrypting(true);
    try {
      const res = await axios.post("http://localhost:8080/api/crypto/encrypt", {
        message: encryptMessage,
        password: encryptPassword,
      });
      setEncryptedResult(res.data.result);
    } catch (err) {
      console.error(err);
      setEncryptError("Erro ao encriptar. Verifique a senha ou a API.");
    } finally {
      setIsEncrypting(false);
    }
  };

  const handleDecrypt = async () => {
    setDecryptError("");
    setDecryptedResult("");
    setIsDecrypting(true);
    try {
      const res = await axios.post("http://localhost:8080/api/crypto/decrypt", {
        message: decryptMessage,
        password: decryptPassword,
      });
      setDecryptedResult(res.data.result);
    } catch (err) {
      console.error(err);
      setDecryptError("Erro ao desencriptar. Verifique a mensagem ou a senha.");
    } finally {
      setIsDecrypting(false);
    }
  };

  // Definição de tipo para o evento de clique, garantindo compatibilidade com TSX/JSX
  interface ClipboardEvent extends React.MouseEvent<HTMLTextAreaElement> {
    target: HTMLTextAreaElement;
  }

  const handleResultClick = (e: ClipboardEvent): void => {
    e.target.select();
    try {
      // Tenta copiar para o clipboard usando o método compatível com iframes
      document.execCommand('copy');
    } catch (err) {
      console.warn("Não foi possível copiar automaticamente.");
    }
  };


  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-gray-900 to-blue-950 text-gray-100 font-['Inter',_sans-serif]">
      
      {/* --- Conteúdo Principal --- */}
      <main className="flex-1 p-4 sm:p-10 flex flex-col items-center gap-8">
        
        {/* Botão Novo Processo / Reset (Cor de destaque discreta) */}
        <button
          onClick={handleReset}
          className="bg-red-700/70 hover:bg-red-600 text-white py-3 px-6 rounded-lg font-bold uppercase tracking-wider transition-all duration-300 transform hover:scale-105 active:scale-100 shadow-xl flex items-center gap-2"
        >
          <RefreshCw size={20} /> Novo Processo
        </button>

        {/* Container para os Cards de Encriptação/Decriptação */}
        <div className="flex flex-wrap justify-center items-start gap-8 w-full">
            
            {/* --- Card de Encriptação --- */}
            <div className={cardStyle}>
              <h2 className="text-3xl font-bold flex items-center gap-3 text-cyan-400">
                <Lock size={28} /> Encriptar
              </h2>
              
              <textarea
                placeholder="Digite sua mensagem aqui..."
                value={encryptMessage}
                onChange={(e) => setEncryptMessage(e.target.value)}
                className={`${inputBaseStyle} resize-none h-40 sm:h-48`}
              />
              <input
                type="password"
                placeholder="Senha"
                value={encryptPassword}
                onChange={(e) => setEncryptPassword(e.target.value)}
                className={inputBaseStyle}
              />
              <button
                onClick={handleEncrypt}
                disabled={isEncrypting || !encryptMessage || !encryptPassword}
                className={`${buttonBaseStyle} bg-green-600/80 text-white hover:bg-green-600`}
              >
                {isEncrypting ? <Spinner /> : "Encriptar"}
              </button>

              {encryptError && (
                <p className="text-red-400 text-sm text-center font-medium">
                  {encryptError}
                </p>
              )}

              {encryptedResult && (
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-gray-400">
                    Resultado (clique para copiar):
                  </label>
                  <textarea
                    readOnly
                    value={encryptedResult}
                    className={`${inputBaseStyle} resize-none h-40 sm:h-48 select-all cursor-copy`}
                    onClick={handleResultClick}
                  />
                </div>
              )}
            </div>

            {/* --- Card de Decriptação --- */}
            <div className={cardStyle}>
              <h2 className="text-3xl font-bold flex items-center gap-3 text-yellow-400">
                <Unlock size={28} /> Desencriptar
              </h2>
              
              <textarea
                placeholder="Cole a mensagem encriptada aqui..."
                value={decryptMessage}
                onChange={(e) => setDecryptMessage(e.target.value)}
                className={`${inputBaseStyle} resize-none h-40 sm:h-48`}
              />
              <input
                type="password"
                placeholder="Senha"
                value={decryptPassword}
                onChange={(e) => setDecryptPassword(e.target.value)}
                className={inputBaseStyle}
              />
              <button
                onClick={handleDecrypt}
                disabled={isDecrypting || !decryptMessage || !decryptPassword}
                className={`${buttonBaseStyle} bg-yellow-500/80 text-gray-900 hover:bg-yellow-500`}
              >
                {isDecrypting ? <Spinner /> : "Desencriptar"}
              </button>

              {decryptError && (
                 <p className="text-red-400 text-sm text-center font-medium">
                  {decryptError}
                </p>
              )}

              {decryptedResult && (
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-gray-400">
                    Mensagem Descriptografada:
                  </label>
                  <textarea
                    readOnly
                    value={decryptedResult}
                    className={`${inputBaseStyle} resize-none h-40 sm:h-48`}
                  />
                </div>
              )}
            </div>
        </div>
      </main>

      {/* --- Footer --- */}
      <footer className="bg-gray-900/80 backdrop-blur-sm border-t border-gray-700 text-gray-400 py-6 flex justify-center items-center gap-8">
        <a
          href="https://github.com/luiz01204"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 hover:text-blue-400 transition-colors"
        >
          <Github size={22} /> GitHub
        </a>
        <a
          href="https://www.linkedin.com/in/luiz-ant%C3%B4nio-dos-santos-machado-393bb314b/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 hover:text-blue-400 transition-colors"
        >
          <Linkedin size={22} /> LinkedIn
        </a>
      </footer>
    </div>
  );
}