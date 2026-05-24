import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export type UndertoneType = 'warm' | 'cool' | 'neutral' | 'olive';

export interface AnalysisResult {
  id: string;
  date: string;
  undertone: UndertoneType;
  label: string;
}

export interface PlayerStats {
  totalGames: number;
  gamesHistory: AnalysisResult[];
  beautyNotes: string;
}

const DEFAULT_STATS: PlayerStats = {
  totalGames: 0,
  gamesHistory: [],
  beautyNotes: 'Belum ada catatan. Tambahkan shade foundation, nomor lipstik, atau merk makeup favoritmu di sini...',
};

const UNDERTONE_LABELS: Record<UndertoneType, string> = {
  'warm': 'Warm Undertone',
  'cool': 'Cool Undertone',
  'neutral': 'Neutral Undertone',
  'olive': 'Olive Undertone',
};

@Injectable({
  providedIn: 'root'
})
export class GameService {
  private statsSubject = new BehaviorSubject<PlayerStats>(this.loadStats());
  stats$ = this.statsSubject.asObservable();

  constructor() {}

  get currentStats(): PlayerStats {
    return this.statsSubject.value;
  }

  saveAnalysisResult(undertone: UndertoneType): void {
    const stats = { ...this.currentStats };

    const result: AnalysisResult = {
      id: Date.now().toString(),
      date: new Date().toISOString(),
      undertone,
      label: UNDERTONE_LABELS[undertone],
    };

    stats.gamesHistory = [result, ...stats.gamesHistory];
    if (stats.gamesHistory.length > 50) {
      stats.gamesHistory = stats.gamesHistory.slice(0, 50);
    }

    stats.totalGames++;

    this.statsSubject.next(stats);
    this.saveStats(stats);
  }

  saveBeautyNotes(notes: string): void {
    const stats = { ...this.currentStats };
    stats.beautyNotes = notes;
    this.statsSubject.next(stats);
    this.saveStats(stats);
  }

  private loadStats(): PlayerStats {
    try {
      const saved = localStorage.getItem('tonematch_data_v3');
      if (saved) {
        return { ...DEFAULT_STATS, ...JSON.parse(saved) };
      }
      
      // Fallback untuk migrasi data lama
      const oldV2 = localStorage.getItem('tonematch_stats_v2');
      if (oldV2) {
        const parsed = JSON.parse(oldV2);
        return { 
          ...DEFAULT_STATS, 
          totalGames: parsed.totalGames || 0,
          gamesHistory: parsed.gamesHistory || []
        };
      }
    } catch (e) {}
    return { ...DEFAULT_STATS };
  }

  private saveStats(stats: PlayerStats): void {
    try {
      localStorage.setItem('tonematch_data_v3', JSON.stringify(stats));
    } catch (e) {}
  }

  resetStats(): void {
    const fresh: PlayerStats = { ...DEFAULT_STATS };
    this.statsSubject.next(fresh);
    this.saveStats(fresh);
    localStorage.removeItem('tonematch_stats_v2');
    localStorage.removeItem('tonematch_stats');
  }
}
