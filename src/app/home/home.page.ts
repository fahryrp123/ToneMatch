import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage {

  showSplash = true;
  showTipModal = false;

  constructor(private router: Router) { }

  beginAnalysis() {
    this.showSplash = false;
  }

  startAnalysis() {
    this.router.navigate(['/play']);
  }

  showTip() {
    this.showTipModal = true;
  }

  hideTip() {
    this.showTipModal = false;
  }
}
