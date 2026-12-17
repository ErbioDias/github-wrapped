// Layout da área do usuário: recebe o slot paralelo {modal} (@modal), onde a rota
// interceptada "Compartilhar" abre por cima da tela atual.
export default function UsuarioLayout({
  children,
  modal,
}: {
  children: React.ReactNode;
  modal: React.ReactNode;
}) {
  return (
    <>
      {children}
      {modal}
    </>
  );
}
