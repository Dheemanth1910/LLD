class EmailMessage {
  constructor(
    readonly to: string[],
    readonly cc: string[],
    readonly subject: string,
    readonly body: string,
    readonly highPriority: boolean,
  ) {}
  getEmail(): string {
    return `
        to : ${this.to.reduce((prev, curr) => prev + curr)}
        cc : ${this.cc.reduce((prev, curr) => prev + curr)}
        subject : ${this.subject}
        body : ${this.body}
        high priority : ${this.highPriority ? "true" : "false"}
    `;
  }
}

export class EmailBuilder {
  private to: string[] = [];
  private cc: string[] = [];
  private subject: string = "";
  private body: string = "";
  private highPriority: boolean = false;

  private checkEmail(email: string): boolean {
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return emailRegex.test(email);
  }
  addTo(email: string): EmailBuilder {
    if (this.checkEmail(email)) this.to.push(email);
    return this;
  }
  addCC(email: string): EmailBuilder {
    if (this.checkEmail(email)) this.cc.push(email);    
    return this;
  }
  setSubject(subject: string): EmailBuilder {
    this.subject = subject;
    return this;
  }
  setBody(body: string): EmailBuilder {
    this.body = body;
    return this;
  }
  markAsHighPriority(): EmailBuilder {
    this.highPriority = true;
    return this;
  }

  build(): EmailMessage {
    return new EmailMessage(
      this.to,
      this.cc,
      this.subject,
      this.body,
      this.highPriority,
    );
  }
}
