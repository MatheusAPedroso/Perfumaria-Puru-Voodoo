import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Perfume } from '../../services/types/types';
import { PerfumeService } from '../../services/perfumeService';
import { ActivatedRoute, Route, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';


@Component({
  standalone: true,
  selector: 'app-perfume-form',
  imports: [FormsModule, CommonModule],
  templateUrl: './perfume-form.html',
  styleUrl: './perfume-form.css',
})
export class PerfumeForm {

  titulo:string= 'Cadastro de Perfumes';
  perfumeId?: number;

  perfume: Perfume = {} as Perfume;

  constructor(private services: PerfumeService,
              private router: Router,
              private route: ActivatedRoute
  ) {

    this.perfumeId = Number(this.route.snapshot.params['id']);

    if (this.perfumeId) {
      services.buscarPorId(this.perfumeId).subscribe(perfume => {
        if (perfume) {
          this.perfume.id = perfume.id;
          this.perfume.nome = perfume.nome;
          this.perfume.marca = perfume.marca;
          this.perfume.preco = perfume.preco;
          this.perfume.descricao = (perfume as any).descricao || (perfume as any).descriçao || '';
          this.perfume.imagem = perfume.imagem || '';
        }
      });
    }
  }

  submeter() {
    if (this.perfume.id) {
      this.services.editar(this.perfume).subscribe(() => {
        this.router.navigate(['/perfumes']);
      });
    } else {
      this.services.incluir(this.perfume).subscribe(() => {
        this.router.navigate(['/perfumes']);
      });
    }
  }
}