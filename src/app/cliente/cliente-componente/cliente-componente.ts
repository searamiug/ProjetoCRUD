import { Component } from '@angular/core'; // Importa o decorator Component do Angular, que “marca” esta classe como um componente reutilizável na UI

@Component({ // Aplica o decorator @Component, que fornece ao Angular a “configuração” deste componente
  selector: 'app-cliente-componente', // Define o nome da tag HTML deste componente (ex.: <app-cliente-componente></app-cliente-componente>)
  imports: [], // Lista de imports usados no template (componente standalone); aqui está vazio porque ainda não estás a usar nada
  templateUrl: './cliente-componente.html', // Indica o ficheiro HTML externo que contém o template (a “vista”) deste componente
  styleUrl: './cliente-componente.css', // Indica o ficheiro CSS externo com os estilos aplicados ao template deste componente
}) // Fecha o objecto de configuração do @Component e termina a aplicação do decorator
export class ClienteComponente {} // Exporta a classe do componente (para poderes importá-la noutros ficheiros); por enquanto está vazia (sem lógica)
