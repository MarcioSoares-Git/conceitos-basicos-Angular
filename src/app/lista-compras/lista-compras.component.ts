import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms'; 
import { Itemlista } from './itemlista';
import {CommonModule} from '@angular/common';

@Component({
  selector: 'app-lista-compras',
  imports: [FormsModule, CommonModule],
  templateUrl: './lista-compras.component.html',
  styleUrl: './lista-compras.component.scss'
})
export class ListaComprasComponent {
  item: string = '';

  lista: Itemlista[] = [];

  adicionarItem() {
    let novoItem = new Itemlista();
    novoItem.nome = this.item;
    novoItem.id = this.lista.length + 1;  
    this.lista.push(novoItem); 

    this.item = '';

  }

  riscadoitem(item: Itemlista) {
    item.comprado = !item.comprado;
  }

  limparLista() {
    this.lista = [];
  }

}
