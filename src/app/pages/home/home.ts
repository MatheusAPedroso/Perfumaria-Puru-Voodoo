import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CardItem } from '../../shared/card-item/card-item';
import { PerfumeService } from '../../services/perfumeService';
import { Perfume } from '../../services/types/types';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';


@Component({
  standalone: true,
  selector: 'app-home',
  imports: [CommonModule, CardItem],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
  titulo: string = 'Bem Vindos Puru Voodooo';
  perfumes: Perfume[] = [];
  carregando: boolean = true;
  erro: string | null = null;

  constructor(
    private service: PerfumeService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) { }

  irParaCadastro(): void {
    this.router.navigate(['/cadastro']);
  }

  ngOnInit(): void {
    this.carregando = true;
    this.erro = null;
    console.log('Iniciando carregamento de perfumes...');
    
    this.service.listar().subscribe({
      next: (list) => {
        console.log('✓ Perfumes recebidos:', list);
        this.perfumes = list;
        this.carregando = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('✗ Erro ao carregar perfumes:', err);
        this.erro = 'Erro ao carregar produtos. Tente novamente.';
        this.carregando = false;
        this.cdr.detectChanges();
      }
    });
  }
}
