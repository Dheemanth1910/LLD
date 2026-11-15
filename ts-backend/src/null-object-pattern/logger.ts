interface Logger{
    log(message : string) : void ;
}

class NullLogger implements Logger{
    log(message : string) : void {
        //Wantedly Doing Nothing
    }
}

export class ConsoleLoggerForNull implements Logger{
    log(message: string): void {
        console.log("Console Logging the Message " + message);
    }
}

export class LoggingService {
    constructor(private logger : Logger = new NullLogger()){};
    placeOrder(id : string) : void {
        this.logger.log("order placed Id : " + id );
    }
}

