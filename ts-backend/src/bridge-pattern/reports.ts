interface ReportRenderer {
  renderHeader(title: string): void;
  renderRow(cells: string[]): void;
  renderFooter(): void;
}

 abstract class Report {
  constructor(protected renderer: ReportRenderer) {}
  abstract generate(): void;
}

export class SalesReport extends Report {
  generate(): void {
    this.renderer.renderHeader("Sales Report");
    this.renderer.renderRow(["Laptop", "12", "60000"]);
    this.renderer.renderRow(["Phone", "30", "45000"]);
    this.renderer.renderFooter();
  }
}

export class InventoryReport extends Report{
    generate(): void {
        this.renderer.renderHeader("Inventory Report");
        this.renderer.renderRow(['Laptop' , '12']);
        this.renderer.renderRow(['Phone' , '11']);
        this.renderer.renderFooter();
    }
}

export class ExpenseReport extends Report{
    generate(): void {
        this.renderer.renderHeader("Expense Report");
        this.renderer.renderRow(['Laptop' , '1200']);
        this.renderer.renderRow(['Phone' , '1100']);
        this.renderer.renderFooter();
    }
}

export class CsvRenderer implements ReportRenderer {
  renderHeader(title: string) { console.log(`# ${title}`); }
  renderRow(cells: string[]) { console.log(cells.join(",")); }
  renderFooter() { console.log("# end"); }
}

export class HtmlRenderer implements ReportRenderer{
    renderHeader(title: string): void {
        console.log(`<h1> ${title}</h1>`)
    }
    renderRow(cells: string[]): void {
        console.log( ` <tr>  <td> ${cells.join(" ")} </td> </tr>` )
    }
    renderFooter(): void {
        console.log(` <h2> The end </h2>`);
    }
}

export class PdfRenderer implements ReportRenderer{
    renderHeader(title: string): void {
        console.log(` pdf ${title}`)
    }
        renderRow(cells: string[]): void {
        console.log( ` pdf |  ${cells.join(" | ")} ` )
    }
    renderFooter(): void {
        console.log(` PDF  end `);
    }
}