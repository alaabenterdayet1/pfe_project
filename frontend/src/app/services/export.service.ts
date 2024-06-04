import { Injectable } from '@angular/core';
import * as XLSX from 'xlsx';

@Injectable({
  providedIn: 'root'
})
export class ExportService {

  constructor() { }

  exportToExcel(indicators: any[], fileName: string): void {
    const ind = indicators.map(indicator => {
      return {
        Bassin: indicator?.bassin,
        Temperature: indicator?.indicateurs?.temperature + " C°",
        PH: indicator?.indicateurs?.pH,
        Nitrate: indicator?.indicateurs?.nitrate,
        Nitrite: indicator?.indicateurs?.nitrite,
        "Taux de sels": indicator?.indicateurs?.salt,
        Niveau: indicator?.indicateurs?.niveau,
        Date: this.formatDate(indicator?.indicateurs?.createdAt)
      }
    })
    console.log(ind)
    const worksheet: XLSX.WorkSheet = XLSX.utils.json_to_sheet(ind);
    const workbook: XLSX.WorkBook = { Sheets: { 'data': worksheet }, SheetNames: ['data'] };
    XLSX.writeFile(workbook, `${fileName}.xlsx`);
  }

  private formatDate(dateString: string): string {
    const date = new Date(dateString);
    const day = ('0' + date.getDate()).slice(-2);
    const month = ('0' + (date.getMonth() + 1)).slice(-2);
    const year = date.getFullYear();
    const hours = ('0' + date.getHours()).slice(-2);
    const minutes = ('0' + date.getMinutes()).slice(-2);
    return `${day}-${month}-${year} ${hours}:${minutes}`;
  }
}

