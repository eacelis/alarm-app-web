import Link from "next/link";
import { BellIcon, EyeIcon, RefreshIcon, UserPlusIcon } from "./components/auth-icons";

export default function Home() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 py-16">
      <section className="relative z-10 flex w-full max-w-md flex-col items-center gap-7">
        <BellIcon />

        <div className="w-full rounded-[10px] bg-[#18e66b] px-7 py-8 text-black shadow-[var(--page-shadow)] sm:px-8">
          <header className="mb-8 text-center">
            <h1 className="text-[2.1rem] font-bold tracking-tight text-black">Bienvenido</h1>
            <p className="mx-auto mt-3 max-w-[18ch] text-[1.15rem] font-semibold leading-8 text-black">
              Ingresa tus credenciales para continuar
            </p>
          </header>

          <form className="space-y-5">
            <label className="block">
              <span className="mb-2 block text-[1rem] font-medium text-black">E-mail</span>
              <input
                type="email"
                placeholder="ejemplo@correo.com"
                className="h-12 w-full rounded-md border border-black/15 bg-[#052717] px-4 text-[0.98rem] text-white outline-none transition placeholder:text-white/70 focus:border-black/40"
              />
            </label>

            <label className="block">
              <span className="mb-2 block text-[1rem] font-medium text-black">Contrasena</span>
              <div className="flex h-12 items-center rounded-md border border-black/15 bg-[#052717] pr-3 focus-within:border-black/40">
                <input
                  type="password"
                  placeholder="........"
                  className="h-full flex-1 bg-transparent px-4 text-[0.98rem] tracking-[0.18em] text-white outline-none placeholder:text-white/90"
                  aria-label="Contrasena"
                />
                <button
                  type="button"
                  className="text-white/85 transition hover:text-white"
                  aria-label="Mostrar contrasena"
                >
                  <EyeIcon />
                </button>
              </div>
            </label>

            <Link
              href="/alarms"
              className="mt-3 flex h-[52px] w-full items-center justify-center rounded-md bg-[#052717] text-lg font-semibold text-white transition hover:bg-[#073520]"
            >
              Iniciar sesion
            </Link>
          </form>

          <footer className="mt-8 flex flex-col gap-3 text-[0.98rem] font-medium sm:flex-row sm:items-center sm:justify-between">
            <Link href="/register" className="inline-flex items-center gap-1.5 text-black hover:opacity-75">
              <UserPlusIcon />
              Registrate
            </Link>
            <a href="#" className="inline-flex items-center gap-1.5 text-black hover:opacity-75">
              <RefreshIcon />
              Olvide contrasena
            </a>
          </footer>
        </div>
      </section>
    </main>
  );
}
