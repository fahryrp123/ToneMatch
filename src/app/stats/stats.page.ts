import { Component, OnInit, OnDestroy } from '@angular/core';
import { AlertController } from '@ionic/angular';
import { GameService, PlayerStats } from '../services/game.service';
import { Subscription } from 'rxjs';

interface UndertoneBreakdown {
  id: string;
  label: string;
  color: string;
  count: number;
  percentage: number;
}

@Component({
  selector: 'app-stats',
  templateUrl: 'stats.page.html',
  styleUrls: ['stats.page.scss'],
  standalone: false,
})
export class StatsPage implements OnInit, OnDestroy {
  stats: PlayerStats | null = null;
  undertoneBreakdown: UndertoneBreakdown[] = [];
  private sub!: Subscription;

  private undertoneMap: Record<string, { label: string; color: string; palette: string[] }> = {
    'warm': {
      label: 'Warm Undertone',
      color: '#C6763C',
      palette: ['#FBD1AD', '#C6A63C', '#8FA17B', '#B6493B', '#D87A5E']
    },
    'cool': {
      label: 'Cool Undertone',
      color: '#4A6CA5',
      palette: ['#E4E7FF', '#3B6EE3', '#C8CCCE', '#40B869', '#5A273F']
    },
    'neutral': {
      label: 'Neutral Undertone',
      color: '#926C6B',
      palette: ['#F3F3DF', '#D6A4A5', '#A2B099', '#4D586B']
    },
    'olive': {
      label: 'Olive Undertone',
      color: '#7C9151',
      palette: ['#F8B5A7', '#CBAA2A', '#F3EEDB', '#DB6D52', '#7C9151']
    },
    // fallback untuk format lama
    'pitch-match': { label: 'Warm Undertone', color: '#C6763C', palette: ['#FBD1AD', '#C6A63C', '#8FA17B'] },
    'interval': { label: 'Cool Undertone', color: '#4A6CA5', palette: ['#E4E7FF', '#3B6EE3', '#C8CCCE'] },
    'sequence': { label: 'Neutral Undertone', color: '#926C6B', palette: ['#F3F3DF', '#D6A4A5', '#A2B099'] },
  };

  constructor(
    private gameService: GameService,
    private alertCtrl: AlertController
  ) {}

  ngOnInit() {
    this.sub = this.gameService.stats$.subscribe(s => {
      this.stats = s;
      this.buildUndertoneBreakdown();
    });
  }

  ngOnDestroy() {
    this.sub?.unsubscribe();
  }

  private buildUndertoneBreakdown() {
    if (!this.stats || this.stats.gamesHistory.length === 0) {
      this.undertoneBreakdown = [];
      return;
    }

    const counts: Record<string, number> = {};
    for (const game of this.stats.gamesHistory) {
      counts[game.undertone] = (counts[game.undertone] || 0) + 1;
    }

    const total = this.stats.gamesHistory.length;
    this.undertoneBreakdown = Object.entries(counts).map(([id, count]) => ({
      id,
      label: this.undertoneMap[id]?.label || id,
      color: this.undertoneMap[id]?.color || '#999',
      count,
      percentage: Math.round((count / total) * 100)
    })).sort((a, b) => b.count - a.count);
  }

  getUndertoneName(mode: string): string {
    return this.undertoneMap[mode]?.label || 'Tidak Diketahui';
  }

  getUndertoneColor(mode: string): string {
    return this.undertoneMap[mode]?.color || '#999';
  }

  getUndertoneColors(mode: string): string[] {
    return (this.undertoneMap[mode]?.palette || ['#ccc']).slice(0, 4);
  }

  async clearHistory() {
    const alert = await this.alertCtrl.create({
      header: 'Hapus Riwayat',
      message: 'Yakin ingin menghapus semua riwayat analisis? Tindakan ini tidak dapat dibatalkan.',
      buttons: [
        { text: 'Batal', role: 'cancel' },
        {
          text: 'Hapus Semua',
          role: 'destructive',
          handler: () => {
            this.gameService.resetStats();
          }
        }
      ]
    });
    await alert.present();
  }
}
