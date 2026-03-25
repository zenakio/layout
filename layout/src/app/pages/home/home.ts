import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  requisicao = [
    {
      nome:'HTML',
      descricao: 'Estrutura da página'
    },
    {
      nome:'CSS',
      descricao: 'Estilização da página'
    },
    {
      nome:'JavaScript',
      descricao: 'Interatividade da página'
    }
  ];
}
