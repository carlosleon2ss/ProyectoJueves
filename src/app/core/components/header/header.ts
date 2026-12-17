import { DOCUMENT } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  imports: [FormsModule],
  selector: 'app-header',
  styleUrl: './header.css',
  templateUrl: './header.html',
})
export class Header {
  private readonly document = inject(DOCUMENT);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  protected readonly isDark = signal(
    this.document.documentElement.classList.contains('dark-theme'),
  );
  protected searchTerm = this.route.snapshot.queryParamMap.get('q') ?? '';
  protected readonly user = { name: 'Administrador', role: 'ADMINISTRADOR' };

  protected toggleTheme(): void {
    this.isDark.update((isDark) => !isDark);
    this.document.documentElement.classList.toggle('dark-theme', this.isDark());
  }

  protected search(): void {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { q: this.searchTerm.trim() || null },
      queryParamsHandling: 'merge',
    });
  }
}
