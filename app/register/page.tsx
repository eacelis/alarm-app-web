import Link from "next/link";
import { BellIcon, ProfileIcon, UploadIcon } from "../components/auth-icons";

export default function RegisterPage() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 py-10">
      <section className="relative z-10 flex w-full max-w-xl flex-col items-center gap-7">
        <BellIcon />

        <div className="w-full rounded-[10px] bg-[#18e66b] px-7 py-8 text-black shadow-[var(--page-shadow)] sm:px-8">
          <header className="mb-8">
            <h1 className="text-[2.1rem] font-bold tracking-tight text-black">Crea tu cuenta</h1>
            <p className="mt-2 text-[1rem] text-black/65">Unete a nuestra comunidad hoy mismo.</p>
          </header>

          <form className="space-y-6">
            <div>
              <h2 className="text-[1.1rem] font-bold text-black">Informacion Personal</h2>
            </div>

            <div className="rounded-[8px] border border-black/25 bg-[#86D9A7] px-6 py-7 text-center">
              <div className="flex justify-center">
                <ProfileIcon />
              </div>
              <p className="mt-5 text-lg font-medium text-black">Foto de perfil</p>
              <p className="mt-2 text-sm text-black/60">Sube una foto clara para tu identificacion.</p>
              <input
                id="profile-photo"
                type="file"
                accept="image/*"
                className="sr-only"
              />
              <label
                htmlFor="profile-photo"
                className="mx-auto mt-4 inline-flex h-10 items-center gap-2 rounded-[8px] bg-[#052717] px-4 text-sm font-medium text-white transition hover:bg-[#073520]"
              >
                <UploadIcon />
                Subir Foto
              </label>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block">
                <span className="mb-2 block text-[1rem] font-medium text-black">Nombre</span>
                <input
                  type="text"
                  placeholder="Ej. Juan"
                  className="h-12 w-full rounded-md border border-black/15 bg-[#052717] px-4 text-[0.98rem] text-white outline-none transition placeholder:text-white/80 focus:border-black/40"
                />
              </label>

              <label className="block">
                <span className="mb-2 block text-[1rem] font-medium text-black">Apellido</span>
                <input
                  type="text"
                  placeholder="Ej. Perez"
                  className="h-12 w-full rounded-md border border-black/15 bg-[#052717] px-4 text-[0.98rem] text-white outline-none transition placeholder:text-white/80 focus:border-black/40"
                />
              </label>
            </div>

            <label className="block">
              <span className="mb-2 block text-[1rem] font-medium text-black">Email</span>
              <input
                type="email"
                placeholder="juan.perez@ejemplo.com"
                className="h-12 w-full rounded-md border border-black/15 bg-[#052717] px-4 text-[0.98rem] text-white outline-none transition placeholder:text-white/80 focus:border-black/40"
              />
            </label>

            <label className="block">
              <span className="mb-2 block text-[1rem] font-medium text-black">Contrasena</span>
              <input
                type="password"
                placeholder="........"
                className="h-12 w-full rounded-md border border-black/15 bg-[#052717] px-4 text-[0.98rem] text-white outline-none transition placeholder:text-white/90 focus:border-black/40"
              />
            </label>

            <label className="block">
              <span className="mb-2 block text-[1rem] font-medium text-black">Fecha de nacimiento</span>
              <div className="flex h-12 items-center rounded-md border border-black/15 bg-[#052717] focus-within:border-black/40">
                <input
                  type="date"
                  className="h-full flex-1 bg-transparent px-4 text-[0.98rem] text-white outline-none [color-scheme:dark]"
                />
              </div>
            </label>

            <label className="flex items-start gap-3 pt-1 text-sm text-black">
              <input type="checkbox" className="mt-1 h-4 w-4 rounded-sm accent-[#052717]" />
              <span>
                Acepto los <span className="font-semibold underline">terminos y condiciones</span> y la
                politica de privacidad de la plataforma.
              </span>
            </label>

            <div className="space-y-5 pt-2">
              <Link
                href="/"
                className="flex h-[52px] w-full items-center justify-center rounded-md bg-[#052717] text-lg font-semibold text-white transition hover:bg-[#073520]"
              >
                Registrarse
              </Link>

              <div className="text-center">
                <Link href="/" className="font-semibold text-black hover:opacity-75">
                  Volver al Login
                </Link>
              </div>
            </div>
          </form>
        </div>
      </section>
    </main>
  );
}
