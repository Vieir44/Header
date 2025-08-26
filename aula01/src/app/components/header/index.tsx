export function Header() {
  return (
    <header className="flex px-2 py-4 bg-zinc-900 text-white">
      <div className="flex items-center justify-between w-full mx-auto max-w-7xl">
        
        <div className="text-white">
          Meu Timão
        </div>

        <nav>
          <ul className="flex text-white items-center justify-center gap-2">
             <li><a href="/">Home</a></li>

            <a href="/produtos">
                <li>Produtos</li>
            </a>

            <li><a href="/ultimosjgs">Ultimos Jogos</a></li>
          </ul>
        </nav>
        
      </div>
    </header>
  );
}