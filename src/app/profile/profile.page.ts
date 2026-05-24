import { Component, OnInit, OnDestroy } from '@angular/core';
import { AlertController } from '@ionic/angular';
import { GameService, PlayerStats } from '../services/game.service';
import { Subscription } from 'rxjs';

interface UndertoneInfo {
  label: string;
  seasonLabel: string;
  color: string;
  bestColors: string[];
  avoidColors: string[];
  desc: string;
}

@Component({
  selector: 'app-profile',
  templateUrl: 'profile.page.html',
  styleUrls: ['profile.page.scss'],
  standalone: false,
})
export class ProfilePage implements OnInit, OnDestroy {
  stats: PlayerStats | null = null;
  userName = 'Beauty Enthusiast';
  
  isEditingNotes = false;
  tempNotes = '';

  private sub!: Subscription;

  private undertoneData: Record<string, UndertoneInfo> = {
    'warm': {
      label: 'Warm Undertone',
      seasonLabel: 'Spring / Autumn',
      color: '#C6763C',
      bestColors: ['Mustard', 'Terracotta', 'Olive Green', 'Coral', 'Cream'],
      avoidColors: ['Icy Blue', 'Cool Grey', 'Stark White', 'Fuchsia'],
      desc: 'Kulitmu memancarkan rona keemasan. Kamu akan sangat bersinar jika memakai warna-warna yang hangat dan earthy.'
    },
    'cool': {
      label: 'Cool Undertone',
      seasonLabel: 'Summer / Winter',
      color: '#4A6CA5',
      bestColors: ['Navy Blue', 'Emerald Green', 'Plum', 'True Red', 'Pure White'],
      avoidColors: ['Orange', 'Mustard Yellow', 'Tomato Red', 'Khaki'],
      desc: 'Kulitmu memiliki rona kebiruan/merah muda yang elegan. Warna-warna tajam dan dingin akan membuat kontras wajahmu sempurna.'
    },
    'neutral': {
      label: 'Neutral Undertone',
      seasonLabel: 'All Seasons',
      color: '#926C6B',
      bestColors: ['Dusty Rose', 'Soft Grey', 'Teal', 'Jade Green', 'Off-White'],
      avoidColors: ['Warna Neon Terang', 'Warna Terlalu Pucat/Washed-out'],
      desc: 'Kulitmu sangat seimbang. Kamu sangat beruntung karena bisa beradaptasi dengan hampir semua spektrum warna pakaian.'
    },
    'olive': {
      label: 'Olive Undertone',
      seasonLabel: 'Deep Autumn / Winter',
      color: '#7C9151',
      bestColors: ['Burgundy', 'Deep Teal', 'Charcoal', 'Rust', 'Olive'],
      avoidColors: ['Pastel Pucat', 'Neon Pink', 'Lilac', 'Kuning Terang'],
      desc: 'Rona kulitmu sangat eksotis dengan sedikit sentuhan kehijauan. Earth tones dan jewel tones yang dalam adalah teman terbaikmu.'
    }
  };

  constructor(
    private gameService: GameService,
    private alertCtrl: AlertController
  ) {}

  ngOnInit() {
    this.sub = this.gameService.stats$.subscribe(s => {
      this.stats = s;
      this.tempNotes = s.beautyNotes;
    });
    this.loadUserName();
  }

  ngOnDestroy() {
    this.sub?.unsubscribe();
  }

  private loadUserName() {
    const saved = localStorage.getItem('tonematch_username');
    if (saved) this.userName = saved;
  }

  async editName() {
    const alert = await this.alertCtrl.create({
      header: 'Ubah Nama',
      inputs: [
        {
          name: 'name',
          type: 'text',
          placeholder: 'Masukkan namamu',
          value: this.userName
        }
      ],
      buttons: [
        { text: 'Batal', role: 'cancel' },
        {
          text: 'Simpan',
          handler: (data) => {
            if (data.name?.trim()) {
              this.userName = data.name.trim();
              localStorage.setItem('tonematch_username', this.userName);
            }
          }
        }
      ]
    });
    await alert.present();
  }

  getDominantUndertone(): UndertoneInfo | null {
    if (!this.stats || this.stats.gamesHistory.length === 0) {
      return null;
    }
    const counts: Record<string, number> = {};
    for (const g of this.stats.gamesHistory) {
      counts[g.undertone] = (counts[g.undertone] || 0) + 1;
    }
    // Cari yang paling banyak
    let max = 0;
    let dominant = 'neutral';
    for (const [key, val] of Object.entries(counts)) {
      if (val > max) {
        max = val;
        dominant = key;
      }
    }
    return this.undertoneData[dominant] || null;
  }

  toggleEditNotes() {
    if (this.isEditingNotes) {
      // Save
      this.gameService.saveBeautyNotes(this.tempNotes);
    }
    this.isEditingNotes = !this.isEditingNotes;
  }

  async resetProgress() {
    const alert = await this.alertCtrl.create({
      header: 'Reset Data',
      message: 'Yakin ingin menghapus semua profil, riwayat analisis, dan catatan belanjamu? Tindakan ini tidak dapat dibatalkan.',
      buttons: [
        { text: 'Batal', role: 'cancel' },
        {
          text: 'Reset Sekarang',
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
