import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  requisicao = [
    {
      tecnologia:'HTML',
      descricao: 'HTML (HyperText Markup Language) é a linguagem base utilizada para estruturar páginas na web. Ele define elementos como títulos, parágrafos, imagens, links, listas e formulários, organizando o conteúdo de forma clara e semântica. Essa organização facilita tanto a navegação dos usuários quanto a leitura por mecanismos de busca. Além disso, o HTML serve como fundação para outras tecnologias, permitindo a integração com estilos e scripts que tornam a página mais completa e funcional.'
    },
    {
      tecnologia:'CSS',
      descricao: 'CSS (Cascading Style Sheets) é responsável pela aparência visual das páginas web. Com ele, é possível controlar cores, fontes, espaçamentos, tamanhos e posicionamentos dos elementos, criando layouts organizados e atraentes. O CSS também permite desenvolver interfaces responsivas, que se adaptam a diferentes dispositivos e tamanhos de tela. Separando o design da estrutura, ele facilita a manutenção do código e possibilita a criação de experiências visuais modernas e consistentes.'
    },
    {
      tecnologia:'JavaScript',
      descricao: 'JavaScript é a linguagem de programação que traz interatividade para as páginas web. Com ela, é possível criar funcionalidades como validação de formulários, animações, menus dinâmicos e atualização de conteúdo sem recarregar a página. É utilizada no desenvolvimento moderno, sendo a base de frameworks e bibliotecas populares. O JavaScript transforma páginas estáticas em aplicações completas, proporcionando uma experiência mais dinâmica, rápida e interativa para o usuário.'
    }
  ];
}
