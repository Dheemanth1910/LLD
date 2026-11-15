
interface OrderState{
    pay(order : Order) :void;
    ship(order : Order ) :void;
    cancel(order : Order ) :void;
};

class CreatedState implements OrderState{
    pay(order : Order ) : void{
        console.log( "Paid for the Order !! ");
        console.log( " Transitioning to Paid State") ; 
        order.setState( new PaidState());
    }
    ship(order: Order): void {
        console.log(" Cannot ship an unpaid Order");
    }
    cancel(order: Order): void {
        console.log(" Cancelling order !! " );
        order.setState(new CancelledState());
    }
}

class PaidState implements OrderState{
    pay(order: Order): void {
        console.log(" Already paid for the order ") ; 
        //idempotency checks 
    }
    ship(order: Order): void {
        console.log("Shipping the order ") ; 
        order.setState(new ShippedState());
    }
    cancel(order: Order): void {
        console.log("Cancelling the order after payment , Initiating Refund" );
        order.setState(new CancelledState());
    }
}

class CancelledState implements OrderState{
    pay(order: Order): void {
        console.log("Cancelled Order Cannot pay again")
    }
    ship(order: Order): void {
        console.log(" Cannot Ship Cancelled order");
    }
    cancel(order: Order): void {
        console.log("Already cancelled the order ");
    }

}

class ShippedState implements OrderState{
    pay(order: Order): void {
        console.log("Shipped Order Cannot pay again")
    }
    ship(order: Order): void {
        console.log("Already Shipped ") ; 
    }
    cancel(order: Order): void {
        console.log(" Cannot cancel a shipped Order ");
    }
}

export class Order{
    private currentState : OrderState = new CreatedState() ;
    setState(state : OrderState) : void{
        this.currentState = state;
    }
    pay()    { this.currentState.pay(this); }
    ship()   { this.currentState.ship(this); }
    cancel() { this.currentState.cancel(this); } 
};
