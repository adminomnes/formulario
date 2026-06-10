export function Footer() {
  return (
    <footer className="border-t border-gold/10 py-6 md:py-8 mt-auto">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <p className="text-xs md:text-sm text-desert dark:text-desert-light">
          &copy; {new Date().getFullYear()} Miss Trans Taltal. Todos los derechos reservados.
        </p>
        <p className="text-xs text-desert/60 dark:text-desert-light/60 mt-1">
          Un certamen inclusivo que celebra la diversidad, la belleza y el talento.
        </p>
      </div>
    </footer>
  )
}
