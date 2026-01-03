import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "~/components/ui/card";

export function Welcome() {
  return <main className="p-12">
  <section className="flex justify-center items-center min-h-[60vh]">
    <div className="max-w-md w-full">
      <Card>
        <CardHeader>
          <CardTitle>Bem-vindo ao Gerenciador de Tarefas AI 👋</CardTitle>
          <CardDescription>
            Esta é a sua central inteligente de produtividade. Gerencie tarefas de maneira mais rápida e eficiente com a ajuda da IA.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ul className="list-disc list-inside text-muted-foreground space-y-2">
            <li>Adicione, edite e acompanhe tarefas</li>
            <li>Obtenha sugestões inteligentes</li>
            <li>Automatize fluxos de trabalho</li>
          </ul>
        </CardContent>
        <CardFooter>
          <a href="/tasks" className="w-full">
            <button
              type="button"
              className="w-full bg-primary text-primary-foreground rounded-md px-4 py-2 font-medium hover:bg-primary/90 transition"
            >
              Começar Agora
            </button>
          </a>
        </CardFooter>
      </Card>
    </div>
  </section>
  </main>
}
