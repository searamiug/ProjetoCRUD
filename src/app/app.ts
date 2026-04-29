import { Component, signal } from '@angular/core'; // Importa o decorator @Component (para definir um componente) e a função signal (para criar estado reativo) a partir do Angular core
import { RouterOutlet } from '@angular/router'; // Importa o RouterOutlet, que é a “janela” onde as rotas (páginas) são renderizadas
import { ClienteComponente } from './cliente/cliente-componente/cliente-componente'; // Importa o componente ClienteComponente para o poderes usar dentro deste componente (App)

@Component({ // Aplica o decorator @Component para dizer ao Angular: “esta classe é um componente” e definir as suas configurações
  selector: 'app-root', // Define a tag HTML principal deste componente (normalmente usada no index.html como <app-root></app-root>)
  imports: [RouterOutlet, ClienteComponente], // Declara dependências (standalone): RouterOutlet para rotas e ClienteComponente para o usar no template
  templateUrl: './app.html', // Aponta para o ficheiro HTML que contém a estrutura/visualização deste componente
  styleUrl: './app.css' // Aponta para o ficheiro CSS com os estilos do componente (em alguns projectos pode ser styleUrls: ['...'])
}) // Fecha a configuração do @Component
export class App { // Exporta a classe App para o Angular conseguir instanciá-la e renderizá-la como componente
  protected readonly titulo = signal('Exercício 01 - Angular'); // Cria um signal (estado reativo) com o texto do título; protected limita o acesso e readonly evita reatribuição direta
} // Fecha a classe do componente

