import { Component, ChangeDetectorRef, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { RouterLink } from '@angular/router';
import { Perfume } from '../../services/types/types';
import { PerfumeService } from '../../services/perfumeService';
import { AuthService } from '../../services/authService';


@Component({
  standalone: true,
  selector: 'app-perfume-listagem',
  imports: [RouterLink],
  templateUrl: './perfume-listagem.html',
  styleUrl: './perfume-listagem.css',
})
export class PerfumeListagem implements OnInit {

  listaPerfumes: Perfume[] = [];

  constructor(private service: PerfumeService,
    private router: Router,
    private cdr: ChangeDetectorRef,
    private authService: AuthService
  ) { }

  ngOnInit(): void {
    this.service.listar().subscribe((perfumes: Perfume[]) => {
      this.listaPerfumes = perfumes;
       this.cdr.detectChanges();
    })
  }

  excluir(id: number){
    if(id){
      this.service.excluir(id).subscribe(()=>{
        window.location.reload()
      })
    }
  }

  logout(): void {
    this.authService.logoutAdmin();
    this.router.navigate(['/']);
  }

}
