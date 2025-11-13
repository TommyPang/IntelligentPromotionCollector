import { Component, OnInit } from '@angular/core';
import {DealService} from "../../services/deal.service";
import {Deal} from "../../common/deal";

@Component({
  selector: 'app-deal',
  templateUrl: './deal.component.html',
  styleUrls: ['./deal.component.css']
})
export class DealComponent implements OnInit {

  public deals: Deal[] = [];
  public chosen: string = "price";
  public keyword: string = "";
  public conditions: string[] = ["price", "extent", "brand", "overall"];
  public compareFunc = [
    (v: Deal, v2: Deal) => {
      return v.current - v2.current;
    },
    (v: Deal, v2: Deal) => {
      return -(v.extent - v2.extent);
    },
    (v: Deal, v2: Deal) => {
      return 0;
    },
    (v: Deal, v2: Deal) => {
      let s1 = 0.5 * v.current + 0.5 * v.extent;
      let s2 = 0.5 * v2.current + 0.5 * v2.extent;
      return s1 - s2;
    },
  ];

  constructor(private dealService: DealService) {
    this.lazyInit();
  }

  ngOnInit(): void {}

  updatePref(v: string) {
    this.chosen = v;
  }

  resetPref() {
    this.keyword = "";
  }

  public sort(input: string): void {
    this.keyword = input;
    for (let i = 0; i < 4; i++) {
      if (this.chosen === this.conditions[i]) {
        this.deals.sort(this.compareFunc[i]);
      }
    }
  }

  public filterPredicate(keyword: string, targetText: string): boolean {
    // Ignore case sensitivity
    const lowerKeyword = keyword.toLowerCase();
    const lowerTargetText = targetText.toLowerCase();
    console.log(lowerKeyword); console.log(targetText);

    // Check for partial matches
    const keywordParts = lowerKeyword.split(' ');
    return keywordParts.every(keywordPart => {
      return lowerTargetText.includes(keywordPart);
    });
  }

  lazyInit() {
    const length: number = 6;
    for (let i = 0; i < length; i++) {
      let deal: Deal = new Deal();
      deal.name = this.generateRandomString();
      deal.extent = Math.random();
      deal.current = this.getRandomNumber();
      deal.original = deal.current / deal.extent;
      this.deals.push(deal);
    }
  }

  getRandomNumber(): number {
    const max: number = 20;
    const min: number = 1;
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  generateRandomString(): string {
    let result = '';
    const length: number = 5;
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    const charactersLength = characters.length;

    for (let i = 0; i < length; i++) {
      result += characters.charAt(Math.floor(Math.random() * charactersLength));
    }

    return result;
  }

  public openLink(link: string): void {
    window.open(link, '_blank');
  }
}
